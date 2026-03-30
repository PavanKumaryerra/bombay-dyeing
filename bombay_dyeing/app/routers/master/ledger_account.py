from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.master.ledger_account import (
    LedgerAccountCreate,
    LedgerAccountUpdate,
    LedgerAccountResponse
)
from app.services.master import ledger_account as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/ledger-accounts",
    tags=["Master — Ledger Accounts"]
)


@router.get(
    "/",
    response_model=List[LedgerAccountResponse]
)
def list_accounts(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_all(db)


@router.get(
    "/{account_id}",
    response_model=LedgerAccountResponse
)
def get_account(
    account_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, account_id)


@router.post(
    "/",
    response_model=LedgerAccountResponse,
    status_code=201
)
def create_account(
    data: LedgerAccountCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{account_id}",
    response_model=LedgerAccountResponse
)
def update_account(
    account_id: int,
    data: LedgerAccountUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.update(db, account_id, data, current_user.id)


@router.delete("/{account_id}")
def delete_account(
    account_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.delete(db, account_id, current_user.id)
