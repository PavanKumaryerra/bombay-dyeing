from sqlalchemy import (Column, Integer, String, Boolean,
    DateTime, ForeignKey)
from sqlalchemy.sql import func
from app.database import Base


class Narration(Base):
    __tablename__ = "narrations"

    id = Column(Integer, primary_key=True, autoincrement=True)
    narration_text = Column(String, nullable=False, unique=True)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)
