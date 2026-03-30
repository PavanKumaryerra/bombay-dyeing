from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime
from decimal import Decimal
from app.schemas.master.trial_balance_group import TrialBalanceGroupResponse

VALID_BALANCE_TYPES = ["Credit", "Debit"]


class LedgerAccountCreate(BaseModel):
    account_name: str
    city: Optional[str] = None
    opening_balance: Decimal = 0
    opening_balance_type: Optional[str] = None
    closing_balance: Decimal = 0
    closing_balance_type: Optional[str] = None
    trial_balance_group_id: Optional[int] = None

    @field_validator("account_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Account name cannot be empty")
        return v.strip().upper()

    @field_validator("opening_balance_type", "closing_balance_type")
    @classmethod
    def balance_type_must_be_valid(cls, v):
        if v is not None and v not in VALID_BALANCE_TYPES:
            raise ValueError(
                f"Balance type must be one of: {VALID_BALANCE_TYPES}"
            )
        return v


class LedgerAccountUpdate(BaseModel):
    account_name: Optional[str] = None
    city: Optional[str] = None
    opening_balance: Optional[Decimal] = None
    opening_balance_type: Optional[str] = None
    closing_balance: Optional[Decimal] = None
    closing_balance_type: Optional[str] = None
    trial_balance_group_id: Optional[int] = None

    @field_validator("account_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Account name cannot be empty")
        if v:
            return v.strip().upper()
        return v

    @field_validator("opening_balance_type", "closing_balance_type")
    @classmethod
    def balance_type_must_be_valid(cls, v):
        if v is not None and v not in VALID_BALANCE_TYPES:
            raise ValueError(
                f"Balance type must be one of: {VALID_BALANCE_TYPES}"
            )
        return v


class LedgerAccountResponse(BaseModel):
    id: int
    account_name: str
    city: Optional[str]
    opening_balance: Decimal
    opening_balance_type: Optional[str]
    closing_balance: Decimal
    closing_balance_type: Optional[str]
    trial_balance_group_id: Optional[int]
    trial_balance_group: Optional[TrialBalanceGroupResponse] = None
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
