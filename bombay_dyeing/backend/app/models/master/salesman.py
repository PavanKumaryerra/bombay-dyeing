from sqlalchemy import (Column, Integer, String, Boolean,
    DateTime, ForeignKey, Numeric)
from sqlalchemy.sql import func
from app.database import Base


class Salesman(Base):
    __tablename__ = "salesmen"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(150), nullable=False)
    general_sales_commission = Column(Numeric(5, 2), default=0)
    scheme_sales_commission = Column(Numeric(5, 2), default=0)
    offer_commission = Column(Numeric(5, 2), default=0)
    other_commission = Column(Numeric(5, 2), default=0)
    monthly_target = Column(Numeric(15, 2), default=0)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)
