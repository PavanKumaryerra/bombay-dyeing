from sqlalchemy import (Column, Integer, String, Boolean,
    DateTime, ForeignKey, Numeric, Date)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Scheme(Base):
    __tablename__ = "schemes"

    id = Column(Integer, primary_key=True, autoincrement=True)
    scheme_name = Column(String(200), nullable=False)
    starting_date = Column(Date, nullable=False)
    installment_period = Column(Integer, nullable=False)
    draw_date = Column(Date, nullable=True)
    number_of_installments = Column(Integer, nullable=False)
    installment_amount = Column(Numeric(15, 2), nullable=False)
    total_amount = Column(Numeric(15, 2), nullable=True)
    # Stored manually — calculated as number_of_installments x installment_amount
    # Set this in the service layer before saving
    gift_amount = Column(Numeric(15, 2), default=0)
    number_of_draws = Column(Integer, default=0)
    collection_account_id = Column(Integer,
        ForeignKey("ledger_accounts.id"), nullable=True)
    gift_account_id = Column(Integer,
        ForeignKey("ledger_accounts.id"), nullable=True)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    # Relationships
    collection_account = relationship("LedgerAccount",
        foreign_keys=[collection_account_id],
        back_populates="schemes_collection")
    gift_account = relationship("LedgerAccount",
        foreign_keys=[gift_account_id],
        back_populates="schemes_gift")
    # joinings = relationship("SchemeJoining",
    #     back_populates="scheme")  # TODO: uncomment when SchemeJoining model is created
