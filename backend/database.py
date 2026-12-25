from datetime import datetime
from sqlalchemy import create_engine, Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import declarative_base, sessionmaker, relationship

DATABASE_URL = "sqlite:///./pdks.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Shift(Base):
    __tablename__ = "shifts"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)        # Örn: Sabah Vardiyası
    start_time = Column(String, nullable=False)  # Örn: "09:00"
    end_time = Column(String, nullable=False)    # Örn: "18:00"
    tolerance_min = Column(Integer, default=10)  # Geç kalma toleransı (dk)

class Employee(Base):
    __tablename__ = "employees"
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    shift_id = Column(Integer, ForeignKey("shifts.id"), nullable=True)
    shift = relationship("Shift")
    device_id = Column(String, nullable=True)

class Attendance(Base):
    __tablename__ = "attendance"
    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    action = Column(String, nullable=False)      # "IN" veya "OUT"
    timestamp = Column(DateTime, default=datetime.now)
    status = Column(String, default="Zamanında") # "Zamanında" / "Geç Kaldı"
    employee = relationship("Employee")

def init_db():
    Base.metadata.create_all(bind=engine)