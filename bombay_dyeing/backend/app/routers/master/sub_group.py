from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.schemas.master.sub_group import (
    SubGroupCreate,
    SubGroupUpdate,
    SubGroupResponse
)
from app.services.master import sub_group as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/sub-groups",
    tags=["Master — Sub Groups"]
)


@router.get(
    "/",
    response_model=List[SubGroupResponse]
)
def list_sub_groups(
    product_group_id: Optional[int] = Query(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_all(db, product_group_id=product_group_id)


@router.get(
    "/{sub_group_id}",
    response_model=SubGroupResponse
)
def get_sub_group(
    sub_group_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, sub_group_id)


@router.post(
    "/",
    response_model=SubGroupResponse,
    status_code=201
)
def create_sub_group(
    data: SubGroupCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{sub_group_id}",
    response_model=SubGroupResponse
)
def update_sub_group(
    sub_group_id: int,
    data: SubGroupUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.update(db, sub_group_id, data, current_user.id)


@router.delete("/{sub_group_id}")
def delete_sub_group(
    sub_group_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.delete(db, sub_group_id, current_user.id)
