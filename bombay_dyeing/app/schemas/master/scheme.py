from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime, date
from decimal import Decimal
from app.schemas.master.ledger_account import LedgerAccountResponse


class SchemeCreate(BaseModel):
    scheme_name: str
    starting_date: date
    installment_period: int
    draw_date: Optional[date] = None
    number_of_installments: int
    installment_amount: Decimal
    gift_amount: Decimal = 0
    number_of_draws: int = 0
    collection_account_id: Optional[int] = None
    gift_account_id: Optional[int] = None

    @field_validator("scheme_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Scheme name cannot be empty")
        return v.strip().upper()

    @field_validator("installment_period", "number_of_installments")
    @classmethod
    def must_be_positive(cls, v):
        if v <= 0:
            raise ValueError("Value must be positive")
        return v

    @field_validator("installment_amount")
    @classmethod
    def amount_must_be_positive(cls, v):
        if v <= 0:
            raise ValueError("Installment amount must be positive")
        return v


class SchemeUpdate(BaseModel):
    scheme_name: Optional[str] = None
    starting_date: Optional[date] = None
    installment_period: Optional[int] = None
    draw_date: Optional[date] = None
    number_of_installments: Optional[int] = None
    installment_amount: Optional[Decimal] = None
    gift_amount: Optional[Decimal] = None
    number_of_draws: Optional[int] = None
    collection_account_id: Optional[int] = None
    gift_account_id: Optional[int] = None

    @field_validator("scheme_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Scheme name cannot be empty")
        if v:
            return v.strip().upper()
        return v

    @field_validator("installment_period", "number_of_installments")
    @classmethod
    def must_be_positive(cls, v):
        if v is not None and v <= 0:
            raise ValueError("Value must be positive")
        return v

    @field_validator("installment_amount")
    @classmethod
    def amount_must_be_positive(cls, v):
        if v is not None and v <= 0:
            raise ValueError("Installment amount must be positive")
        return v


class SchemeResponse(BaseModel):
    id: int
    scheme_name: str
    starting_date: date
    installment_period: int
    draw_date: Optional[date]
    number_of_installments: int
    installment_amount: Decimal
    total_amount: Optional[Decimal]
    gift_amount: Decimal
    number_of_draws: int
    collection_account_id: Optional[int]
    gift_account_id: Optional[int]
    collection_account: Optional[LedgerAccountResponse] = None
    gift_account: Optional[LedgerAccountResponse] = None
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
