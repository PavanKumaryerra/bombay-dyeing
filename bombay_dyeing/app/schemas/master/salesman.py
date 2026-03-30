from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime
from decimal import Decimal


class SalesmanCreate(BaseModel):
    name: str
    general_sales_commission: Decimal = 0
    scheme_sales_commission: Decimal = 0
    offer_commission: Decimal = 0
    other_commission: Decimal = 0
    monthly_target: Decimal = 0

    @field_validator("name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Salesman name cannot be empty")
        return v.strip().upper()

    @field_validator(
        "general_sales_commission",
        "scheme_sales_commission",
        "offer_commission",
        "other_commission"
    )
    @classmethod
    def commission_must_be_valid(cls, v):
        if v < 0 or v > 100:
            raise ValueError("Commission must be between 0 and 100")
        return v


class SalesmanUpdate(BaseModel):
    name: Optional[str] = None
    general_sales_commission: Optional[Decimal] = None
    scheme_sales_commission: Optional[Decimal] = None
    offer_commission: Optional[Decimal] = None
    other_commission: Optional[Decimal] = None
    monthly_target: Optional[Decimal] = None

    @field_validator("name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Salesman name cannot be empty")
        if v:
            return v.strip().upper()
        return v

    @field_validator(
        "general_sales_commission",
        "scheme_sales_commission",
        "offer_commission",
        "other_commission"
    )
    @classmethod
    def commission_must_be_valid(cls, v):
        if v is not None and (v < 0 or v > 100):
            raise ValueError("Commission must be between 0 and 100")
        return v


class SalesmanResponse(BaseModel):
    id: int
    name: str
    general_sales_commission: Decimal
    scheme_sales_commission: Decimal
    offer_commission: Decimal
    other_commission: Decimal
    monthly_target: Decimal
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
