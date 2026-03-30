from sqlalchemy import (Column, Integer, String, Boolean,
    DateTime, ForeignKey, Numeric)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Item(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True, autoincrement=True)
    item_code = Column(String(20), nullable=False, unique=True)
    item_name = Column(String(255), nullable=False)
    design = Column(String(100), nullable=True)
    colour = Column(String(100), nullable=True)
    product_group_id = Column(Integer,
        ForeignKey("product_groups.id"), nullable=False)
    sub_group_id = Column(Integer,
        ForeignKey("sub_groups.id"), nullable=True)
    item_type = Column(String(20), default="Each")
    size = Column(String(50), nullable=True)
    mrp = Column(Numeric(10, 2), nullable=False)
    discount_amount = Column(Numeric(10, 2), default=0)
    cost_price = Column(Numeric(10, 2), default=0)
    opening_qty = Column(Numeric(10, 3), default=0)
    min_qty = Column(Numeric(10, 3), default=0)
    max_qty = Column(Numeric(10, 3), default=0)
    tax_percentage = Column(Numeric(5, 2), default=5)
    hsn_code = Column(String(20), nullable=True)
    unit = Column(String(20), nullable=True)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    # Relationships
    product_group = relationship("ProductGroup",
        back_populates="items")
    sub_group = relationship("SubGroup",
        back_populates="items")
