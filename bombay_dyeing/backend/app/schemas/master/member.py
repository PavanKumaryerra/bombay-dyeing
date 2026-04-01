from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime


class MemberCreate(BaseModel):
    member_name: str
    address_line1: Optional[str] = None
    address_line2: Optional[str] = None
    address_line3: Optional[str] = None
    city: Optional[str] = None
    sms_number: Optional[str] = None
    phone: Optional[str] = None

    @field_validator("member_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Member name cannot be empty")
        return v.strip().upper()


class MemberUpdate(BaseModel):
    member_name: Optional[str] = None
    address_line1: Optional[str] = None
    address_line2: Optional[str] = None
    address_line3: Optional[str] = None
    city: Optional[str] = None
    sms_number: Optional[str] = None
    phone: Optional[str] = None

    @field_validator("member_name")
    @classmethod
    def name_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Member name cannot be empty")
        if v:
            return v.strip().upper()
        return v


class MemberResponse(BaseModel):
    id: int
    member_code: str
    member_name: str
    address_line1: Optional[str]
    address_line2: Optional[str]
    address_line3: Optional[str]
    city: Optional[str]
    sms_number: Optional[str]
    phone: Optional[str]
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
