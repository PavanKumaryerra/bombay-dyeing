from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime

VALID_GROUP_TYPES = ["Credit", "Debit", "Asset", "Liability", "Bank"]


class TrialBalanceGroupCreate(BaseModel):
    group_name: str
    group_type: str

    @field_validator("group_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Group name cannot be empty")
        return v.strip().upper()
    # Force uppercase — legacy system used uppercase names

    @field_validator("group_type")
    @classmethod
    def type_must_be_valid(cls, v):
        if v not in VALID_GROUP_TYPES:
            raise ValueError(
                f"group_type must be one of: {VALID_GROUP_TYPES}"
            )
        return v


class TrialBalanceGroupUpdate(BaseModel):
    group_name: Optional[str] = None
    group_type: Optional[str] = None

    @field_validator("group_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Group name cannot be empty")
        if v:
            return v.strip().upper()
        return v

    @field_validator("group_type")
    @classmethod
    def type_must_be_valid(cls, v):
        if v is not None and v not in VALID_GROUP_TYPES:
            raise ValueError(
                f"group_type must be one of: {VALID_GROUP_TYPES}"
            )
        return v


class TrialBalanceGroupResponse(BaseModel):
    id: int
    group_name: str
    group_type: str
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
