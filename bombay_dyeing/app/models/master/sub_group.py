from sqlalchemy import (Column, Integer, String, Boolean,
    DateTime, ForeignKey, UniqueConstraint)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class SubGroup(Base):
    __tablename__ = "sub_groups"

    id = Column(Integer, primary_key=True, autoincrement=True)
    sub_group_name = Column(String(100), nullable=False)
    product_group_id = Column(Integer,
        ForeignKey("product_groups.id"), nullable=True)
    is_deleted = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True),
        server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by = Column(Integer, ForeignKey("users.id"), nullable=True)

    __table_args__ = (
        UniqueConstraint("sub_group_name", "product_group_id",
            name="uq_subgroup_per_group"),
    )

    # Relationships
    product_group = relationship("ProductGroup",
        back_populates="sub_groups")
    items = relationship("Item",
        back_populates="sub_group")
