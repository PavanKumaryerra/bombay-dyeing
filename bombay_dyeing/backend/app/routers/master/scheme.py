from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.master.scheme import (
    SchemeCreate,
    SchemeUpdate,
    SchemeResponse
)
from app.services.master import scheme as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/schemes",
    tags=["Master — Schemes"]
)


@router.get(
    "/",
    response_model=List[SchemeResponse]
)
def list_schemes(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_all(db)


@router.get(
    "/{scheme_id}",
    response_model=SchemeResponse
)
def get_scheme(
    scheme_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, scheme_id)


@router.post(
    "/",
    response_model=SchemeResponse,
    status_code=201
)
def create_scheme(
    data: SchemeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{scheme_id}",
    response_model=SchemeResponse
)
def update_scheme(
    scheme_id: int,
    data: SchemeUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.update(db, scheme_id, data, current_user.id)


@router.delete("/{scheme_id}")
def delete_scheme(
    scheme_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.delete(db, scheme_id, current_user.id)
