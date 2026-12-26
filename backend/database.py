import os
from sqlalchemy import create_engine, Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker, relationship
from datetime import datetime

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./shiftx.db")
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

if DATABASE_URL.startswith("sqlite"):
    engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
else:
    engine = create_engine(DATABASE_URL, pool_pre_ping=True)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Company(Base):
    __tablename__ = "companies"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    qr_secret = Column(String, nullable=False)  # Her şirkete özel TOTP anahtarı
    office_lat = Column(Float, default=41.0662)
    office_lng = Column(Float, default=28.9128)
    max_distance_meters = Column(Integer, default=150)
    created_at = Column(DateTime, default=datetime.utcnow)

    shifts = relationship("Shift", back_populates="company")
    employees = relationship("Employee", back_populates="company")
    attendances = relationship("Attendance", back_populates="company")

class Shift(Base):
    __tablename__ = "shifts"
    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False, index=True)
    name = Column(String, nullable=False)
    start_time = Column(String, nullable=False)
    end_time = Column(String, nullable=False)
    tolerance_min = Column(Integer, default=10)

    company = relationship("Company", back_populates="shifts")
    employees = relationship("Employee", back_populates="shift")

class Employee(Base):
    __tablename__ = "employees"
    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False, index=True)
    full_name = Column(String, nullable=False)
    shift_id = Column(Integer, ForeignKey("shifts.id"), nullable=True)
    device_id = Column(String, nullable=True)

    company = relationship("Company", back_populates="employees")
    shift = relationship("Shift", back_populates="employees")
    attendances = relationship("Attendance", back_populates="employee")

class Attendance(Base):
    __tablename__ = "attendances"
    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    action = Column(String, nullable=False)  # IN / OUT
    timestamp = Column(DateTime, default=datetime.now)
    status = Column(String, default="Zamanında")

    company = relationship("Company", back_populates="attendances")
    employee = relationship("Employee", back_populates="attendances")

class LicenseKey(Base):
    __tablename__ = "license_keys"
    id = Column(Integer, primary_key=True, index=True)
    key = Column(String, unique=True, index=True, nullable=False)
    target_company_name = Column(String, nullable=True)  # Kodun üretildiği şirket adı
    contact_email = Column(String, nullable=True)        # Yetkili e-posta / iletişim
    plan_name = Column(String, default="Standart")       # Paket / Süre bilgisi
    is_used = Column(Integer, default=0)                 # 0: Bekliyor, 1: Kullanıldı
    used_by_company = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

def init_db():
    Base.metadata.create_all(bind=engine)