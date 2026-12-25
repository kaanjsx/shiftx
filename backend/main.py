from io import BytesIO
from fastapi.responses import StreamingResponse
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
import time
import pyotp
from datetime import datetime
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
from typing import Optional
import math

from database import SessionLocal, init_db, Shift, Employee, Attendance

# İş yeri koordinatları (Test için kendi bulunduğun yeri yazabilirsin)
OFFICE_LAT = 41.0662
OFFICE_LNG = 28.9128
MAX_DISTANCE_METERS = 150  # İzin verilen maksimum mesafe (metre)

def calculate_distance(lat1, lon1, lat2, lon2):
    R = 6371000  # Dünya yarıçapı (metre)
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2) ** 2
    return R * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

app = FastAPI(title="ShiftX API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

QR_SECRET = pyotp.random_base32()
totp = pyotp.TOTP(QR_SECRET, interval=30)

init_db()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- Şemalar ---
class ScanRequest(BaseModel):
    employee_id: int
    token: str
    device_id: Optional[str] = None
    lat: Optional[float] = None
    lng: Optional[float] = None

class EmployeeCreate(BaseModel):
    full_name: str
    shift_id: Optional[int] = None

class ShiftCreate(BaseModel):
    name: str
    start_time: str
    end_time: str
    tolerance_min: int = 10

# --- Genel & QR ---
@app.get("/")
def root():
    return {"message": "ShiftX API Çalışıyor"}

@app.get("/qr/current")
def get_current_qr():
    token = totp.now()
    remaining = 30 - (int(time.time()) % 30)
    return {"token": token, "remaining_seconds": remaining}

# --- Vardiya (Shift) İşlemleri ---
@app.get("/shifts")
def list_shifts(db: Session = Depends(get_db)):
    return db.query(Shift).all()

@app.post("/shifts")
def create_shift(data: ShiftCreate, db: Session = Depends(get_db)):
    shift = Shift(
        name=data.name,
        start_time=data.start_time,
        end_time=data.end_time,
        tolerance_min=data.tolerance_min,
    )
    db.add(shift)
    db.commit()
    db.refresh(shift)
    return shift

@app.delete("/shifts/{shift_id}")
def delete_shift(shift_id: int, db: Session = Depends(get_db)):
    shift = db.query(Shift).filter(Shift.id == shift_id).first()
    if not shift:
        raise HTTPException(status_code=404, detail="Vardiya bulunamadı.")
    db.delete(shift)
    db.commit()
    return {"ok": True}

# --- Personel İşlemleri ---
@app.get("/employees")
def list_employees(db: Session = Depends(get_db)):
    employees = db.query(Employee).all()
    return [
        {
            "id": e.id,
            "full_name": e.full_name,
            "shift_id": e.shift_id,
            "shift_name": e.shift.name if e.shift else "Atanmadı",
        }
        for e in employees
    ]

@app.post("/employees")
def create_employee(data: EmployeeCreate, db: Session = Depends(get_db)):
    emp = Employee(full_name=data.full_name, shift_id=data.shift_id)
    db.add(emp)
    db.commit()
    db.refresh(emp)
    return {"id": emp.id, "full_name": emp.full_name, "shift_id": emp.shift_id}

@app.delete("/employees/{employee_id}")
def delete_employee(employee_id: int, db: Session = Depends(get_db)):
    emp = db.query(Employee).filter(Employee.id == employee_id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Personel bulunamadı.")
    db.query(Attendance).filter(Attendance.employee_id == employee_id).delete()
    db.delete(emp)
    db.commit()
    return {"ok": True}

# --- Giriş / Çıkış (Scan) ---
@app.post("/scan")
def scan_qr(data: ScanRequest, db: Session = Depends(get_db)):
    if not totp.verify(data.token, valid_window=1):
        raise HTTPException(status_code=400, detail="QR kodun süresi dolmuş veya geçersiz!")

    emp = db.query(Employee).filter(Employee.id == data.employee_id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Personel bulunamadı.")

    # 1. Cihaz Kilidi Kontrolü
    if data.device_id:
        if emp.device_id and emp.device_id != data.device_id:
            raise HTTPException(
                status_code=403,
                detail="Bu personel başka bir cihaza tanımlı! Kendi telefonunuzdan okutun."
            )
        if not emp.device_id:
            emp.device_id = data.device_id
            db.commit()

    # 2. Konum (GPS Geofencing) Kontrolü
    if data.lat is not None and data.lng is not None:
        distance = calculate_distance(OFFICE_LAT, OFFICE_LNG, data.lat, data.lng)
        if distance > MAX_DISTANCE_METERS:
            raise HTTPException(
                status_code=403,
                detail=f"İş yeri dışındasınız! (Mesafe: {int(distance)}m / Limit: {MAX_DISTANCE_METERS}m)"
            )

    last_log = (
        db.query(Attendance)
        .filter(Attendance.employee_id == emp.id)
        .order_by(Attendance.timestamp.desc())
        .first()
    )
    action = "OUT" if last_log and last_log.action == "IN" else "IN"

    now_dt = datetime.now()
    status = "Zamanında"

    # Girişte vardiya geç kalma kontrolü
    if action == "IN" and emp.shift:
        try:
            sh, sm = map(int, emp.shift.start_time.split(":"))
            shift_start = now_dt.replace(hour=sh, minute=sm, second=0, microsecond=0)
            diff_min = int((now_dt - shift_start).total_seconds() // 60)
            if diff_min > emp.shift.tolerance_min:
                status = f"{diff_min} dk Geç Kaldı"
        except Exception:
            pass

    record = Attendance(employee_id=emp.id, action=action, timestamp=now_dt, status=status)
    db.add(record)
    db.commit()
    db.refresh(record)

    return {
        "employee": emp.full_name,
        "action": "Giriş" if action == "IN" else "Çıkış",
        "time": record.timestamp.strftime("%H:%M:%S"),
        "status": status,
    }

@app.get("/attendance/today")
def today_attendance(db: Session = Depends(get_db)):
    today = datetime.now().date()
    logs = db.query(Attendance).order_by(Attendance.timestamp.desc()).all()
    return [
        {
            "id": l.id,
            "employee": l.employee.full_name,
            "action": "Giriş" if l.action == "IN" else "Çıkış",
            "time": l.timestamp.strftime("%H:%M:%S"),
            "status": l.status,
        }
        for l in logs if l.timestamp.date() == today
    ]

@app.get("/export/excel")
def export_excel(db: Session = Depends(get_db)):
    logs = (
        db.query(Attendance)
        .order_by(Attendance.timestamp.desc())
        .all()
    )

    wb = Workbook()
    ws = wb.active
    ws.title = "Puantaj Kayıtları"

    headers = ["ID", "Personel", "İşlem", "Tarih", "Saat", "Durum"]
    ws.append(headers)

    header_fill = PatternFill(start_color="059669", end_color="059669", fill_type="solid")
    header_font = Font(color="FFFFFF", bold=True)
    for col_idx in range(1, len(headers) + 1):
        cell = ws.cell(row=1, column=col_idx)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center")

    for l in logs:
        ws.append([
            l.id,
            l.employee.full_name,
            "Giriş" if l.action == "IN" else "Çıkış",
            l.timestamp.strftime("%d.%m.%Y"),
            l.timestamp.strftime("%H:%M:%S"),
            l.status,
        ])

    widths = [8, 26, 12, 14, 12, 22]
    for i, w in enumerate(widths, start=1):
        ws.column_dimensions[chr(64 + i)].width = w

    stream = BytesIO()
    wb.save(stream)
    stream.seek(0)

    filename = f"ShiftX_Puantaj_{datetime.now().strftime('%Y_%m')}.xlsx"
    return StreamingResponse(
        stream,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename={filename}"},
    )