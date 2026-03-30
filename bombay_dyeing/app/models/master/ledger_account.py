from sqlalchemy import (Column, Integer, String, Boolean,
    DateTime, ForeignKey, Numeric)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class LedgerAccount(Base):
    __tablename__ = "ledger_accounts"

    id = Column(Integer, primary_key=True, autoincrement=True)
    account_name = Column(String(200), nullable=False, unique=True)
    city = Column(String(100), nullable=True)
    opening_balance = Column(Numeric(15, 2), default=0)
    opening_balance_type = Column(String(6), nullable=True)
    # Credit or Debit
    closing_balance = Column(Numeric(15, 2), default=0)
    closing_balance_type = Column(String(6), nullable=True)
    trial_balance_group_id = Column(Integer,
        ForeignKey("trial_balance_groups.id"), nullable=True)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    # Relationships
    trial_balance_group = relationship("TrialBalanceGroup",
        back_populates="ledger_accounts")
    schemes_collection = relationship("Scheme",
        foreign_keys="Scheme.collection_account_id",
        back_populates="collection_account")
    schemes_gift = relationship("Scheme",
        foreign_keys="Scheme.gift_account_id",
        back_populates="gift_account")
    cheque_books = relationship("ChequeBook",
        back_populates="bank_account")
