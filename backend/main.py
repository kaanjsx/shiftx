import os
import math
import secrets
import time
import pyotp
import bcrypt
import jwt
from io import BytesIO
from datetime import datetime, timedelta
from typing import Optional

from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from sqlalchemy.orm import Session
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

from database import SessionLocal, init_db, Company, Shift, Employee, Attendance, LicenseKey

SUPER_ADMIN_KEY = os.getenv("SUPER_ADMIN_KEY", "ShiftX-Master-2026")
JWT_SECRET = os.getenv("JWT_SECRET", "shiftx-super-secret-change-in-production")
JWT_ALGORITHM = "HS256"

app = FastAPI(title="ShiftX Multi-Tenant SaaS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

init_db()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def calculate_distance(lat1, lon1, lat2, lon2):
    R = 6371000
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2) ** 2
    return R * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode("utf-8"), hashed.encode("utf-8"))

def create_token(company_id: int, email: str) -> str:
    payload = {
        "company_id": company_id,
        "email": email,
        "exp": datetime.utcnow() + timedelta(days=7),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

def get_current_company(authorization: Optional[str] = Header(None), db: Session = Depends(get_db)) -> Company:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Oturum açmanız gerekiyor.")
    token = authorization.split(" ", 1)[1]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        company_id = payload.get("company_id")
    except Exception:
        raise HTTPException(status_code=401, detail="Oturum süresi dolmuş veya geçersiz token.")
    company = db.query(Company).filter(Company.id == company_id).first()
    if not company:
        raise HTTPException(status_code=401, detail="Şirket bulunamadı.")
    return company

def _get_company_by_license(key_str: str, db: Session) -> Company:
    lic = db.query(LicenseKey).filter(LicenseKey.key == key_str.strip().upper()).first()
    if not lic:
        raise HTTPException(status_code=404, detail="Geçersiz lisans kodu!")
    company = None
    if lic.used_by_company:
        company = db.query(Company).filter(Company.name == lic.used_by_company).first()
    if not company and getattr(lic, "target_company_name", None):
        company = db.query(Company).filter(Company.name == lic.target_company_name).first()
    if not company:
        raise HTTPException(status_code=404, detail="Bu koda ait kayıtlı şirket bulunamadı!")
    return company

# --- Şemalar ---
class TerminalLoginRequest(BaseModel):
    license_key: str

class RegisterRequest(BaseModel):
    company_name: str
    email: str
    password: str
    license_key: str

class LoginRequest(BaseModel):
    email: str
    password: str

class LicenseKeyCreate(BaseModel):
    target_company_name: str
    contact_email: Optional[str] = None
    plan_name: str = "Standart"

class PortalLoginRequest(BaseModel):
    license_key: str

class PortalSettingsUpdate(BaseModel):
    license_key: str
    name: Optional[str] = None
    office_lat: Optional[float] = None
    office_lng: Optional[float] = None
    max_distance_meters: Optional[int] = None

class PortalEmployeeCreate(BaseModel):
    license_key: str
    full_name: str
    shift_id: Optional[int] = None

class PortalShiftCreate(BaseModel):
    license_key: str
    name: str
    start_time: str
    end_time: str
    tolerance_min: int = 10

class CompanySettingsUpdate(BaseModel):
    name: Optional[str] = None
    office_lat: Optional[float] = None
    office_lng: Optional[float] = None
    max_distance_meters: Optional[int] = None

class ScanRequest(BaseModel):
    company_id: int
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

# --- Genel ---
@app.get("/")
def root():
    return {"message": "ShiftX Multi-Tenant SaaS API Çalışıyor"}

# --- Tek Kodla QR Terminali Girişi ---
@app.post("/auth/terminal")
def terminal_login(data: TerminalLoginRequest, db: Session = Depends(get_db)):
    key_str = data.license_key.strip().upper()
    lic = db.query(LicenseKey).filter(LicenseKey.key == key_str).first()
    if not lic:
        raise HTTPException(status_code=404, detail="Geçersiz lisans kodu!")

    company = None
    if lic.used_by_company:
        company = db.query(Company).filter(Company.name == lic.used_by_company).first()
    if not company and getattr(lic, "target_company_name", None):
        company = db.query(Company).filter(Company.name == lic.target_company_name).first()

    if not company:
        comp_name = (getattr(lic, "target_company_name", None) or "ShiftX Şirket").strip()
        auto_email = f"{key_str.lower()}@terminal.shiftx.local"
        company = Company(
            name=comp_name,
            email=auto_email,
            password_hash=hash_password(secrets.token_hex(16)),
            qr_secret=pyotp.random_base32(),
        )
        db.add(company)
        db.commit()
        db.refresh(company)

        lic.is_used = 1
        lic.used_by_company = company.name
        db.commit()

    token = create_token(company.id, company.email)
    return {
        "token": token,
        "company": {
            "id": company.id,
            "name": company.name,
            "email": company.email,
            "office_lat": company.office_lat,
            "office_lng": company.office_lng,
            "max_distance_meters": company.max_distance_meters,
        },
    }

# --- Kimlik Doğrulama (Auth) ---
@app.post("/auth/register")
def register_company(data: RegisterRequest, db: Session = Depends(get_db)):
    key_str = data.license_key.strip().upper()
    lic = db.query(LicenseKey).filter(LicenseKey.key == key_str).first()
    if not lic:
        raise HTTPException(status_code=400, detail="Geçersiz lisans anahtarı!")
    if lic.is_used == 1:
        raise HTTPException(status_code=400, detail="Bu lisans anahtarı daha önce kullanılmış!")

    existing = db.query(Company).filter(Company.email == data.email.lower().strip()).first()
    if existing:
        raise HTTPException(status_code=400, detail="Bu e-posta adresi zaten kayıtlı.")

    company = Company(
        name=data.company_name.strip(),
        email=data.email.lower().strip(),
        password_hash=hash_password(data.password),
        qr_secret=pyotp.random_base32(),
    )
    db.add(company)
    db.commit()
    db.refresh(company)

    lic.is_used = 1
    lic.used_by_company = company.name
    db.commit()

    token = create_token(company.id, company.email)
    return {
        "token": token,
        "company": {
            "id": company.id,
            "name": company.name,
            "email": company.email,
            "office_lat": company.office_lat,
            "office_lng": company.office_lng,
            "max_distance_meters": company.max_distance_meters,
        },
    }

@app.post("/auth/login")
def login_company(data: LoginRequest, db: Session = Depends(get_db)):
    company = db.query(Company).filter(Company.email == data.email.lower().strip()).first()
    if not company or not verify_password(data.password, company.password_hash):
        raise HTTPException(status_code=401, detail="E-posta veya şifre hatalı.")
    token = create_token(company.id, company.email)
    return {
        "token": token,
        "company": {
            "id": company.id,
            "name": company.name,
            "email": company.email,
            "office_lat": company.office_lat,
            "office_lng": company.office_lng,
            "max_distance_meters": company.max_distance_meters,
        },
    }

# --- SÜPER YÖNETİCİ (Lisans Anahtarı Yönetimi) ---
def verify_super_admin(x_admin_key: Optional[str] = Header(None)):
    if x_admin_key != SUPER_ADMIN_KEY:
        raise HTTPException(status_code=403, detail="Yönetici anahtarı hatalı!")
    return True

@app.get("/admin/keys")
def list_license_keys(_: bool = Depends(verify_super_admin), db: Session = Depends(get_db)):
    keys = db.query(LicenseKey).order_by(LicenseKey.id.desc()).all()
    return [
        {
            "id": k.id,
            "key": k.key,
            "target_company_name": getattr(k, "target_company_name", None) or "Genel",
            "contact_email": getattr(k, "contact_email", None) or "-",
            "plan_name": getattr(k, "plan_name", None) or "Standart",
            "is_used": bool(k.is_used),
            "used_by_company": k.used_by_company,
            "created_at": k.created_at.strftime("%d.%m.%Y %H:%M"),
        }
        for k in keys
    ]

@app.post("/admin/keys")
def generate_license_key(
    data: LicenseKeyCreate,
    _: bool = Depends(verify_super_admin),
    db: Session = Depends(get_db),
):
    prefix = "".join(c for c in data.target_company_name.upper() if c.isalnum())[:4] or "SHFT"
    part1 = secrets.token_hex(2).upper()
    part2 = secrets.token_hex(2).upper()
    new_key = f"SHIFTX-{prefix}-{part1}-{part2}"
    lic = LicenseKey(
        key=new_key,
        target_company_name=data.target_company_name.strip(),
        contact_email=data.contact_email.strip() if data.contact_email else None,
        plan_name=data.plan_name,
        is_used=0,
    )
    db.add(lic)
    db.commit()
    db.refresh(lic)
    return {
        "id": lic.id,
        "key": lic.key,
        "target_company_name": lic.target_company_name,
        "contact_email": lic.contact_email,
        "plan_name": lic.plan_name,
        "is_used": False,
        "used_by_company": None,
        "created_at": lic.created_at.strftime("%d.%m.%Y %H:%M"),
    }

@app.delete("/admin/keys/{key_id}")
def delete_license_key(key_id: int, _: bool = Depends(verify_super_admin), db: Session = Depends(get_db)):
    lic = db.query(LicenseKey).filter(LicenseKey.id == key_id).first()
    if not lic:
        raise HTTPException(status_code=404, detail="Anahtar bulunamadı.")
    db.delete(lic)
    db.commit()
    return {"ok": True}

# --- Şirket Profil & Ayarları ---
@app.get("/company/me")
def get_company_profile(company: Company = Depends(get_current_company)):
    return {
        "id": company.id,
        "name": company.name,
        "email": company.email,
        "office_lat": company.office_lat,
        "office_lng": company.office_lng,
        "max_distance_meters": company.max_distance_meters,
    }

@app.put("/company/settings")
def update_company_settings(
    data: CompanySettingsUpdate,
    company: Company = Depends(get_current_company),
    db: Session = Depends(get_db),
):
    if data.name is not None:
        company.name = data.name.strip()
    if data.office_lat is not None:
        company.office_lat = data.office_lat
    if data.office_lng is not None:
        company.office_lng = data.office_lng
    if data.max_distance_meters is not None:
        company.max_distance_meters = data.max_distance_meters
    db.commit()
    db.refresh(company)
    return {
        "id": company.id,
        "name": company.name,
        "office_lat": company.office_lat,
        "office_lng": company.office_lng,
        "max_distance_meters": company.max_distance_meters,
    }

# --- Şirket Kodu ile İstatistik & Rapor Portalı ---
@app.post("/company/portal")
def company_portal(data: PortalLoginRequest, db: Session = Depends(get_db)):
    key_str = data.license_key.strip().upper()
    lic = db.query(LicenseKey).filter(LicenseKey.key == key_str).first()
    if not lic:
        raise HTTPException(status_code=404, detail="Bu koda ait bir şirket bulunamadı!")

    company = None
    if lic.used_by_company:
        company = db.query(Company).filter(Company.name == lic.used_by_company).first()
    if not company and getattr(lic, "target_company_name", None):
        company = db.query(Company).filter(Company.name == lic.target_company_name).first()

    if not company:
        return {
            "registered": False,
            "license_key": lic.key,
            "target_company_name": getattr(lic, "target_company_name", None) or "Atanmamış",
            "plan_name": getattr(lic, "plan_name", None) or "Standart",
            "message": "Bu kod oluşturulmuş ancak şirket henüz panele kayıt olmamış.",
        }

    employees = db.query(Employee).filter(Employee.company_id == company.id).all()
    logs = (
        db.query(Attendance)
        .filter(Attendance.company_id == company.id)
        .order_by(Attendance.timestamp.desc())
        .all()
    )

    today = datetime.now().date()
    today_logs = [l for l in logs if l.timestamp.date() == today]
    total_in = sum(1 for l in logs if l.action == "IN")
    total_out = sum(1 for l in logs if l.action == "OUT")
    late_count = sum(1 for l in logs if "Geç" in (l.status or ""))
    ontime_count = sum(1 for l in logs if l.action == "IN" and "Geç" not in (l.status or ""))

    emp_stats = []
    for e in employees:
        e_logs = [l for l in logs if l.employee_id == e.id]
        emp_stats.append({
            "id": e.id,
            "full_name": e.full_name,
            "shift_name": e.shift.name if e.shift else "Atanmadı",
            "total_in": sum(1 for l in e_logs if l.action == "IN"),
            "total_out": sum(1 for l in e_logs if l.action == "OUT"),
            "late_count": sum(1 for l in e_logs if "Geç" in (l.status or "")),
            "last_seen": e_logs[0].timestamp.strftime("%d.%m.%Y %H:%M") if e_logs else "Yok",
        })

    return {
        "registered": True,
        "company": {
            "id": company.id,
            "name": company.name,
            "email": company.email,
            "plan_name": getattr(lic, "plan_name", None) or "Standart",
            "license_key": lic.key,
            "office_lat": company.office_lat,
            "office_lng": company.office_lng,
            "max_distance_meters": company.max_distance_meters,
        },
        "stats": {
            "total_employees": len(employees),
            "total_logs": len(logs),
            "today_logs": len(today_logs),
            "total_in": total_in,
            "total_out": total_out,
            "late_count": late_count,
            "ontime_count": ontime_count,
        },
        "employees": emp_stats,
        "logs": [
            {
                "id": l.id,
                "employee": l.employee.full_name,
                "action": "Giriş" if l.action == "IN" else "Çıkış",
                "date": l.timestamp.strftime("%d.%m.%Y"),
                "time": l.timestamp.strftime("%H:%M:%S"),
                "status": l.status or "Zamanında",
            }
            for l in logs
        ],
    }

@app.put("/company/portal/settings")
def update_portal_settings(data: PortalSettingsUpdate, db: Session = Depends(get_db)):
    key_str = data.license_key.strip().upper()
    lic = db.query(LicenseKey).filter(LicenseKey.key == key_str).first()
    if not lic:
        raise HTTPException(status_code=404, detail="Geçersiz lisans kodu!")

    company = None
    if lic.used_by_company:
        company = db.query(Company).filter(Company.name == lic.used_by_company).first()
    if not company and getattr(lic, "target_company_name", None):
        company = db.query(Company).filter(Company.name == lic.target_company_name).first()
    if not company:
        raise HTTPException(status_code=404, detail="Bu koda ait kayıtlı şirket bulunamadı!")

    if data.name is not None and data.name.strip():
        new_name = data.name.strip()
        company.name = new_name
        lic.used_by_company = new_name
    if data.office_lat is not None:
        company.office_lat = data.office_lat
    if data.office_lng is not None:
        company.office_lng = data.office_lng
    if data.max_distance_meters is not None:
        company.max_distance_meters = data.max_distance_meters

    db.commit()
    db.refresh(company)
    return {
        "ok": True,
        "company": {
            "id": company.id,
            "name": company.name,
            "office_lat": company.office_lat,
            "office_lng": company.office_lng,
            "max_distance_meters": company.max_distance_meters,
        },
    }

@app.get("/company/portal/export")
def portal_export_excel(license_key: str, db: Session = Depends(get_db)):
    company = _get_company_by_license(license_key, db)
    logs = (
        db.query(Attendance)
        .filter(Attendance.company_id == company.id)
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
    for i, w in enumerate([8, 26, 12, 14, 12, 22], start=1):
        ws.column_dimensions[chr(64 + i)].width = w
    stream = BytesIO()
    wb.save(stream)
    stream.seek(0)
    filename = f"ShiftX_{company.name.replace(' ', '_')}_Puantaj_{datetime.now().strftime('%Y_%m')}.xlsx"
    return StreamingResponse(
        stream,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename={filename}"},
    )

@app.post("/company/portal/employees")
def portal_add_employee(data: PortalEmployeeCreate, db: Session = Depends(get_db)):
    company = _get_company_by_license(data.license_key, db)
    emp = Employee(company_id=company.id, full_name=data.full_name.strip(), shift_id=data.shift_id)
    db.add(emp)
    db.commit()
    db.refresh(emp)
    return {"id": emp.id, "full_name": emp.full_name, "shift_id": emp.shift_id}

@app.delete("/company/portal/employees/{employee_id}")
def portal_delete_employee(employee_id: int, license_key: str, db: Session = Depends(get_db)):
    company = _get_company_by_license(license_key, db)
    emp = db.query(Employee).filter(Employee.id == employee_id, Employee.company_id == company.id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Personel bulunamadı.")
    db.query(Attendance).filter(Attendance.employee_id == employee_id, Attendance.company_id == company.id).delete()
    db.delete(emp)
    db.commit()
    return {"ok": True}

@app.get("/company/portal/shifts")
def portal_list_shifts(license_key: str, db: Session = Depends(get_db)):
    company = _get_company_by_license(license_key, db)
    return db.query(Shift).filter(Shift.company_id == company.id).all()

@app.post("/company/portal/shifts")
def portal_add_shift(data: PortalShiftCreate, db: Session = Depends(get_db)):
    company = _get_company_by_license(data.license_key, db)
    shift = Shift(
        company_id=company.id,
        name=data.name.strip(),
        start_time=data.start_time,
        end_time=data.end_time,
        tolerance_min=data.tolerance_min,
    )
    db.add(shift)
    db.commit()
    db.refresh(shift)
    return shift

@app.delete("/company/portal/shifts/{shift_id}")
def portal_delete_shift(shift_id: int, license_key: str, db: Session = Depends(get_db)):
    company = _get_company_by_license(license_key, db)
    shift = db.query(Shift).filter(Shift.id == shift_id, Shift.company_id == company.id).first()
    if not shift:
        raise HTTPException(status_code=404, detail="Vardiya bulunamadı.")
    db.delete(shift)
    db.commit()
    return {"ok": True}

# --- Şirkete Özel QR ---
@app.get("/qr/current")
def get_current_qr(company: Company = Depends(get_current_company)):
    totp = pyotp.TOTP(company.qr_secret, interval=30)
    token = totp.now()
    remaining = 30 - (int(time.time()) % 30)
    return {
        "company_id": company.id,
        "company_name": company.name,
        "token": token,
        "remaining_seconds": remaining,
    }

# --- Vardiya (Shift) İşlemleri ---
@app.get("/shifts")
def list_shifts(company: Company = Depends(get_current_company), db: Session = Depends(get_db)):
    return db.query(Shift).filter(Shift.company_id == company.id).all()

@app.post("/shifts")
def create_shift(data: ShiftCreate, company: Company = Depends(get_current_company), db: Session = Depends(get_db)):
    shift = Shift(
        company_id=company.id,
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
def delete_shift(shift_id: int, company: Company = Depends(get_current_company), db: Session = Depends(get_db)):
    shift = db.query(Shift).filter(Shift.id == shift_id, Shift.company_id == company.id).first()
    if not shift:
        raise HTTPException(status_code=404, detail="Vardiya bulunamadı.")
    db.delete(shift)
    db.commit()
    return {"ok": True}

# --- Personel İşlemleri ---
@app.get("/employees")
def list_employees(company: Company = Depends(get_current_company), db: Session = Depends(get_db)):
    employees = db.query(Employee).filter(Employee.company_id == company.id).all()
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
def create_employee(data: EmployeeCreate, company: Company = Depends(get_current_company), db: Session = Depends(get_db)):
    emp = Employee(company_id=company.id, full_name=data.full_name, shift_id=data.shift_id)
    db.add(emp)
    db.commit()
    db.refresh(emp)
    return {"id": emp.id, "full_name": emp.full_name, "shift_id": emp.shift_id}

@app.delete("/employees/{employee_id}")
def delete_employee(employee_id: int, company: Company = Depends(get_current_company), db: Session = Depends(get_db)):
    emp = db.query(Employee).filter(Employee.id == employee_id, Employee.company_id == company.id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Personel bulunamadı.")
    db.query(Attendance).filter(Attendance.employee_id == employee_id, Attendance.company_id == company.id).delete()
    db.delete(emp)
    db.commit()
    return {"ok": True}

# --- Giriş / Çıkış (Scan - Personel Telefonundan Public) ---
@app.post("/scan")
def scan_qr(data: ScanRequest, db: Session = Depends(get_db)):
    company = db.query(Company).filter(Company.id == data.company_id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Şirket bulunamadı.")

    totp = pyotp.TOTP(company.qr_secret, interval=30)
    if not totp.verify(data.token, valid_window=1):
        raise HTTPException(status_code=400, detail="QR kodun süresi dolmuş veya geçersiz!")

    emp = db.query(Employee).filter(Employee.id == data.employee_id, Employee.company_id == company.id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Bu şirkete ait personel bulunamadı.")

    if data.device_id:
        if emp.device_id and emp.device_id != data.device_id:
            raise HTTPException(
                status_code=403,
                detail="Bu personel başka bir cihaza tanımlı! Kendi telefonunuzdan okutun."
            )
        if not emp.device_id:
            emp.device_id = data.device_id
            db.commit()

    if data.lat is not None and data.lng is not None:
        distance = calculate_distance(company.office_lat, company.office_lng, data.lat, data.lng)
        if distance > company.max_distance_meters:
            raise HTTPException(
                status_code=403,
                detail=f"İş yeri dışındasınız! (Mesafe: {int(distance)}m / Limit: {company.max_distance_meters}m)"
            )

    last_log = (
        db.query(Attendance)
        .filter(Attendance.employee_id == emp.id, Attendance.company_id == company.id)
        .order_by(Attendance.timestamp.desc())
        .first()
    )
    action = "OUT" if last_log and last_log.action == "IN" else "IN"

    now_dt = datetime.now()
    status = "Zamanında"

    if action == "IN" and emp.shift:
        try:
            sh, sm = map(int, emp.shift.start_time.split(":"))
            shift_start = now_dt.replace(hour=sh, minute=sm, second=0, microsecond=0)
            diff_min = int((now_dt - shift_start).total_seconds() // 60)
            if diff_min > emp.shift.tolerance_min:
                status = f"{diff_min} dk Geç Kaldı"
        except Exception:
            pass

    record = Attendance(company_id=company.id, employee_id=emp.id, action=action, timestamp=now_dt, status=status)
    db.add(record)
    db.commit()
    db.refresh(record)

    return {
        "company": company.name,
        "employee": emp.full_name,
        "action": "Giriş" if action == "IN" else "Çıkış",
        "time": record.timestamp.strftime("%H:%M:%S"),
        "status": status,
    }

@app.get("/attendance/today")
def today_attendance(company: Company = Depends(get_current_company), db: Session = Depends(get_db)):
    today = datetime.now().date()
    logs = (
        db.query(Attendance)
        .filter(Attendance.company_id == company.id)
        .order_by(Attendance.timestamp.desc())
        .all()
    )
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
def export_excel(company: Company = Depends(get_current_company), db: Session = Depends(get_db)):
    logs = (
        db.query(Attendance)
        .filter(Attendance.company_id == company.id)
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

    filename = f"ShiftX_{company.name.replace(' ', '_')}_Puantaj_{datetime.now().strftime('%Y_%m')}.xlsx"
    return StreamingResponse(
        stream,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename={filename}"},
    )