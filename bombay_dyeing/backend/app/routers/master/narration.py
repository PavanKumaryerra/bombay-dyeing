from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.master.narration import (
    NarrationCreate,
    NarrationUpdate,
    NarrationResponse
)
from app.services.master import narration as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/narrations",
    tags=["Master — Narrations"]
)


@router.get(
    "/",
    response_model=List[NarrationResponse]
)
def list_narrations(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_all(db)


@router.get(
    "/{narration_id}",
    response_model=NarrationResponse
)
def get_narration(
    narration_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, narration_id)


@router.post(
    "/",
    response_model=NarrationResponse,
    status_code=201
)
def create_narration(
    data: NarrationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{narration_id}",
    response_model=NarrationResponse
)
def update_narration(
    narration_id: int,
    data: NarrationUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.update(db, narration_id, data, current_user.id)


@router.delete("/{narration_id}")
def delete_narration(
    narration_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.delete(db, narration_id, current_user.id)
