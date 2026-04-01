from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.master.item import (
    ItemCreate,
    ItemUpdate,
    ItemResponse
)
from app.services.master import item as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/items",
    tags=["Master — Items"]
)


@router.get(
    "/",
    response_model=List[ItemResponse]
)
def list_items(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_all(db)


@router.get(
    "/{item_id}",
    response_model=ItemResponse
)
def get_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, item_id)


@router.post(
    "/",
    response_model=ItemResponse,
    status_code=201
)
def create_item(
    data: ItemCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{item_id}",
    response_model=ItemResponse
)
def update_item(
    item_id: int,
    data: ItemUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.update(db, item_id, data, current_user.id)


@router.delete("/{item_id}")
def delete_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.delete(db, item_id, current_user.id)
