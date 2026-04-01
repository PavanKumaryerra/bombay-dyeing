from sqlalchemy import (Column, Integer, String, Boolean,
    DateTime, ForeignKey, Numeric)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class PurchaseParty(Base):
    __tablename__ = "purchase_parties"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(200), nullable=False)
    address = Column(String, nullable=True)
    city = Column(String(100), nullable=True)
    phone = Column(String(20), nullable=True)
    mobile = Column(String(20), nullable=True)
    fax = Column(String(20), nullable=True)
    email = Column(String(150), nullable=True)
    trial_balance_group_id = Column(Integer,
        ForeignKey("trial_balance_groups.id"), nullable=True)
    reference = Column(String(100), nullable=True)
    rc_number = Column(String(50), nullable=True)
    cst_number = Column(String(50), nullable=True)
    opening_balance = Column(Numeric(15, 2), default=0)
    opening_balance_type = Column(String(6), nullable=True)
    gstin = Column(String(15), nullable=True)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    # Relationships
    trial_balance_group = relationship("TrialBalanceGroup",
        back_populates="purchase_parties")
