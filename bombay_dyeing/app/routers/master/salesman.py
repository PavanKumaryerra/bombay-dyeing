from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.master.salesman import (
    SalesmanCreate,
    SalesmanUpdate,
    SalesmanResponse
)
from app.services.master import salesman as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/salesmen",
    tags=["Master — Salesmen"]
)


@router.get(
    "/",
    response_model=List[SalesmanResponse]
)
def list_salesmen(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_all(db)


@router.get(
    "/{salesman_id}",
    response_model=SalesmanResponse
)
def get_salesman(
    salesman_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, salesman_id)


@router.post(
    "/",
    response_model=SalesmanResponse,
    status_code=201
)
def create_salesman(
    data: SalesmanCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{salesman_id}",
    response_model=SalesmanResponse
)
def update_salesman(
    salesman_id: int,
    data: SalesmanUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.update(db, salesman_id, data, current_user.id)


@router.delete("/{salesman_id}")
def delete_salesman(
    salesman_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.delete(db, salesman_id, current_user.id)
