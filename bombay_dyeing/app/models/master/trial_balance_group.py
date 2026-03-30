from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class TrialBalanceGroup(Base):
    __tablename__ = "trial_balance_groups"

    id = Column(Integer, primary_key=True, autoincrement=True)
    group_name = Column(String(100), nullable=False, unique=True)
    group_type = Column(String(20), nullable=False)
    # Credit, Debit, Asset, Liability, Bank
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    # Relationships
    ledger_accounts = relationship("LedgerAccount",
        back_populates="trial_balance_group")
    purchase_parties = relationship("PurchaseParty",
        back_populates="trial_balance_group")
    sale_parties = relationship("SaleParty",
        back_populates="trial_balance_group")
