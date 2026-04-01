from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime
from decimal import Decimal
from app.schemas.master.trial_balance_group import TrialBalanceGroupResponse
import re

VALID_BALANCE_TYPES = ["Credit", "Debit"]


class PurchasePartyCreate(BaseModel):
    name: str
    address: Optional[str] = None
    city: Optional[str] = None
    phone: Optional[str] = None
    mobile: Optional[str] = None
    fax: Optional[str] = None
    email: Optional[str] = None
    trial_balance_group_id: Optional[int] = None
    reference: Optional[str] = None
    rc_number: Optional[str] = None
    cst_number: Optional[str] = None
    opening_balance: Decimal = 0
    opening_balance_type: Optional[str] = None
    gstin: Optional[str] = None

    @field_validator("name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Party name cannot be empty")
        return v.strip().upper()

    @field_validator("opening_balance_type")
    @classmethod
    def balance_type_must_be_valid(cls, v):
        if v is not None and v not in VALID_BALANCE_TYPES:
            raise ValueError(
                f"Balance type must be one of: {VALID_BALANCE_TYPES}"
            )
        return v

    @field_validator("gstin")
    @classmethod
    def gstin_must_be_valid(cls, v):
        if v is not None and v.strip():
            pattern = r"^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$"
            if not re.match(pattern, v.strip().upper()):
                raise ValueError("Invalid GSTIN format")
            return v.strip().upper()
        return v


class PurchasePartyUpdate(BaseModel):
    name: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    phone: Optional[str] = None
    mobile: Optional[str] = None
    fax: Optional[str] = None
    email: Optional[str] = None
    trial_balance_group_id: Optional[int] = None
    reference: Optional[str] = None
    rc_number: Optional[str] = None
    cst_number: Optional[str] = None
    opening_balance: Optional[Decimal] = None
    opening_balance_type: Optional[str] = None
    gstin: Optional[str] = None

    @field_validator("name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Party name cannot be empty")
        if v:
            return v.strip().upper()
        return v

    @field_validator("opening_balance_type")
    @classmethod
    def balance_type_must_be_valid(cls, v):
        if v is not None and v not in VALID_BALANCE_TYPES:
            raise ValueError(
                f"Balance type must be one of: {VALID_BALANCE_TYPES}"
            )
        return v

    @field_validator("gstin")
    @classmethod
    def gstin_must_be_valid(cls, v):
        if v is not None and v.strip():
            pattern = r"^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$"
            if not re.match(pattern, v.strip().upper()):
                raise ValueError("Invalid GSTIN format")
            return v.strip().upper()
        return v


class PurchasePartyResponse(BaseModel):
    id: int
    name: str
    address: Optional[str]
    city: Optional[str]
    phone: Optional[str]
    mobile: Optional[str]
    fax: Optional[str]
    email: Optional[str]
    trial_balance_group_id: Optional[int]
    trial_balance_group: Optional[TrialBalanceGroupResponse] = None
    reference: Optional[str]
    rc_number: Optional[str]
    cst_number: Optional[str]
    opening_balance: Decimal
    opening_balance_type: Optional[str]
    gstin: Optional[str]
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
