from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime
from decimal import Decimal
from app.schemas.master.product_group import ProductGroupResponse
from app.schemas.master.sub_group import SubGroupResponse

VALID_ITEM_TYPES = ["Each", "Meter", "Kg", "Set", "Pair", "Box"]


class ItemCreate(BaseModel):
    item_name: str
    design: Optional[str] = None
    colour: Optional[str] = None
    product_group_id: int
    sub_group_id: Optional[int] = None
    item_type: str = "Each"
    size: Optional[str] = None
    mrp: Decimal
    discount_amount: Decimal = 0
    cost_price: Decimal = 0
    opening_qty: Decimal = 0
    min_qty: Decimal = 0
    max_qty: Decimal = 0
    tax_percentage: Decimal = 5
    hsn_code: Optional[str] = None
    unit: Optional[str] = None

    @field_validator("item_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Item name cannot be empty")
        return v.strip().upper()

    @field_validator("item_type")
    @classmethod
    def type_must_be_valid(cls, v):
        if v not in VALID_ITEM_TYPES:
            raise ValueError(
                f"Item type must be one of: {VALID_ITEM_TYPES}"
            )
        return v


class ItemUpdate(BaseModel):
    item_name: Optional[str] = None
    design: Optional[str] = None
    colour: Optional[str] = None
    product_group_id: Optional[int] = None
    sub_group_id: Optional[int] = None
    item_type: Optional[str] = None
    size: Optional[str] = None
    mrp: Optional[Decimal] = None
    discount_amount: Optional[Decimal] = None
    cost_price: Optional[Decimal] = None
    opening_qty: Optional[Decimal] = None
    min_qty: Optional[Decimal] = None
    max_qty: Optional[Decimal] = None
    tax_percentage: Optional[Decimal] = None
    hsn_code: Optional[str] = None
    unit: Optional[str] = None

    @field_validator("item_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Item name cannot be empty")
        if v:
            return v.strip().upper()
        return v

    @field_validator("item_type")
    @classmethod
    def type_must_be_valid(cls, v):
        if v is not None and v not in VALID_ITEM_TYPES:
            raise ValueError(
                f"Item type must be one of: {VALID_ITEM_TYPES}"
            )
        return v


class ItemResponse(BaseModel):
    id: int
    item_code: str
    item_name: str
    design: Optional[str]
    colour: Optional[str]
    product_group_id: int
    sub_group_id: Optional[int]
    product_group: Optional[ProductGroupResponse] = None
    sub_group: Optional[SubGroupResponse] = None
    item_type: Optional[str]
    size: Optional[str]
    mrp: Decimal
    discount_amount: Decimal
    cost_price: Decimal
    opening_qty: Decimal
    min_qty: Decimal
    max_qty: Decimal
    tax_percentage: Decimal
    hsn_code: Optional[str]
    unit: Optional[str]
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
