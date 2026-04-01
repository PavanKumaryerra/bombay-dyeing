from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime, date


class ReminderCreate(BaseModel):
    reminder_date: date
    reminder_text: str
    is_whatsapp: bool = False
    expiry_date: Optional[date] = None

    @field_validator("reminder_text")
    @classmethod
    def text_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Reminder text cannot be empty")
        return v.strip()


class ReminderUpdate(BaseModel):
    reminder_date: Optional[date] = None
    reminder_text: Optional[str] = None
    is_whatsapp: Optional[bool] = None
    expiry_date: Optional[date] = None

    @field_validator("reminder_text")
    @classmethod
    def text_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Reminder text cannot be empty")
        if v:
            return v.strip()
        return v


class ReminderResponse(BaseModel):
    id: int
    reminder_date: date
    reminder_text: str
    is_whatsapp: bool
    expiry_date: Optional[date]
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
