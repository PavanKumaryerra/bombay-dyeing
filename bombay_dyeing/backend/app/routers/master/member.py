from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.schemas.master.member import (
    MemberCreate,
    MemberUpdate,
    MemberResponse
)
from app.services.master import member as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/members",
    tags=["Master — Members"]
)


@router.get(
    "/",
    response_model=List[MemberResponse]
)
def list_members(
    q: Optional[str] = Query(None, description="Search by name, code, or SMS number"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if q:
        return service.search(db, q)
    return service.get_all(db)


@router.get(
    "/{member_id}",
    response_model=MemberResponse
)
def get_member(
    member_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, member_id)


@router.post(
    "/",
    response_model=MemberResponse,
    status_code=201
)
def create_member(
    data: MemberCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{member_id}",
    response_model=MemberResponse
)
def update_member(
    member_id: int,
    data: MemberUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.update(db, member_id, data, current_user.id)


@router.delete("/{member_id}")
def delete_member(
    member_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.delete(db, member_id, current_user.id)
