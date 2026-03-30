from sqlalchemy import (Column, Integer, Boolean,
    DateTime, ForeignKey, CheckConstraint)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class ChequeBook(Base):
    __tablename__ = "cheque_books"

    id = Column(Integer, primary_key=True, autoincrement=True)
    bank_account_id = Column(Integer,
        ForeignKey("ledger_accounts.id"), nullable=False)
    cheque_from = Column(Integer, nullable=False)
    cheque_to = Column(Integer, nullable=False)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    __table_args__ = (
        CheckConstraint("cheque_to >= cheque_from",
            name="chk_cheque_range"),
    )

    # Relationships
    bank_account = relationship("LedgerAccount",
        back_populates="cheque_books")
