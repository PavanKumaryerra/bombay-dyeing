from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime


class ProductGroupCreate(BaseModel):
    group_name: str

    @field_validator("group_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Group name cannot be empty")
        return v.strip().upper()


class ProductGroupUpdate(BaseModel):
    group_name: Optional[str] = None

    @field_validator("group_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Group name cannot be empty")
        if v:
            return v.strip().upper()
        return v


class ProductGroupResponse(BaseModel):
    id: int
    group_name: str
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
