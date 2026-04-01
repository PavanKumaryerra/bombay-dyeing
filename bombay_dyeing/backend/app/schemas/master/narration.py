from pydantic import BaseModel, field_validator
from typing import Optional
from datetime import datetime


class NarrationCreate(BaseModel):
    narration_text: str

    @field_validator("narration_text")
    @classmethod
    def text_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError("Narration text cannot be empty")
        return v.strip().upper()


class NarrationUpdate(BaseModel):
    narration_text: Optional[str] = None

    @field_validator("narration_text")
    @classmethod
    def text_must_not_be_empty(cls, v):
        if v is not None and not v.strip():
            raise ValueError("Narration text cannot be empty")
        if v:
            return v.strip().upper()
        return v


class NarrationResponse(BaseModel):
    id: int
    narration_text: str
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
