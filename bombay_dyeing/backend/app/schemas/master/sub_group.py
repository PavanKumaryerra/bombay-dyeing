from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime
from app.schemas.master.product_group import ProductGroupResponse


class SubGroupCreate(BaseModel):
    sub_group_name: str
    product_group_id: Optional[int] = None

    @field_validator("sub_group_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Sub group name cannot be empty")
        return v.strip().upper()


class SubGroupUpdate(BaseModel):
    sub_group_name: Optional[str] = None
    product_group_id: Optional[int] = None

    @field_validator("sub_group_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Sub group name cannot be empty")
        if v:
            return v.strip().upper()
        return v


class SubGroupResponse(BaseModel):
    id: int
    sub_group_name: str
    product_group_id: Optional[int]
    product_group: Optional[ProductGroupResponse] = None
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
