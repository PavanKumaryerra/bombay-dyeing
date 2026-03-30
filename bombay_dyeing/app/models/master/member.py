from sqlalchemy import (Column, Integer, String, Boolean,
    DateTime, ForeignKey)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Member(Base):
    __tablename__ = "members"

    id = Column(Integer, primary_key=True, autoincrement=True)
    member_code = Column(String(20), nullable=False, unique=True)
    member_name = Column(String(200), nullable=False)
    address_line1 = Column(String(255), nullable=True)
    address_line2 = Column(String(255), nullable=True)
    address_line3 = Column(String(255), nullable=True)
    city = Column(String(100), nullable=True)
    sms_number = Column(String(20), nullable=True)
    phone = Column(String(20), nullable=True)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    # Relationships
    # joinings = relationship("SchemeJoining",
    #     back_populates="member")  # TODO: uncomment when SchemeJoining model is created
