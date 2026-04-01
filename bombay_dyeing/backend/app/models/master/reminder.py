from sqlalchemy import (Column, Integer, String, Boolean,
    DateTime, ForeignKey, Date)
from sqlalchemy.sql import func
from app.database import Base


class Reminder(Base):
    __tablename__ = "reminders"

    id = Column(Integer, primary_key=True, autoincrement=True)
    reminder_date = Column(Date, nullable=False)
    reminder_text = Column(String, nullable=False)
    is_whatsapp = Column(Boolean, default=False)
    expiry_date = Column(Date, nullable=True)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)
