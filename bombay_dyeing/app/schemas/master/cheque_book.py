from pydantic import BaseModel, field_validator, model_validator
from typing import Optional
from datetime import datetime
from app.schemas.master.ledger_account import LedgerAccountResponse


class ChequeBookCreate(BaseModel):
    bank_account_id: int
    cheque_from: int
    cheque_to: int

    @model_validator(mode="after")
    def cheque_range_must_be_valid(self):
        if self.cheque_to < self.cheque_from:
            raise ValueError(
                "cheque_to must be greater than or equal to cheque_from"
            )
        return self


class ChequeBookUpdate(BaseModel):
    bank_account_id: Optional[int] = None
    cheque_from: Optional[int] = None
    cheque_to: Optional[int] = None


class ChequeBookResponse(BaseModel):
    id: int
    bank_account_id: int
    bank_account: Optional[LedgerAccountResponse] = None
    cheque_from: int
    cheque_to: int
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
