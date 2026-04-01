from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.master.trial_balance_group import (
    TrialBalanceGroupCreate,
    TrialBalanceGroupUpdate,
    TrialBalanceGroupResponse
)
from app.services.master import trial_balance_group as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/trial-balance-groups",
    tags=["Master — Trial Balance Groups"]
)


@router.get(
    "/",
    response_model=List[TrialBalanceGroupResponse]
)
def list_groups(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
    # All roles can view
):
    return service.get_all(db)


@router.get(
    "/{group_id}",
    response_model=TrialBalanceGroupResponse
)
def get_group(
    group_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, group_id)


@router.post(
    "/",
    response_model=TrialBalanceGroupResponse,
    status_code=201
)
def create_group(
    data: TrialBalanceGroupCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
    # Only admin can create
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{group_id}",
    response_model=TrialBalanceGroupResponse
)
def update_group(
    group_id: int,
    data: TrialBalanceGroupUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
    # Only admin can update
):
    return service.update(db, group_id, data, current_user.id)


@router.delete("/{group_id}")
def delete_group(
    group_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
    # Only admin can delete
):
    return service.delete(db, group_id, current_user.id)
