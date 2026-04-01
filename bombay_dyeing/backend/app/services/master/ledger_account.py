from sqlalchemy.orm import Session, joinedload
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.ledger_account import LedgerAccount
from app.models.master.trial_balance_group import TrialBalanceGroup
from app.schemas.master.ledger_account import (
    LedgerAccountCreate,
    LedgerAccountUpdate
)


def _validate_tb_group(db: Session, group_id: int):
    """Validate that the trial balance group exists and is not deleted."""
    group = db.query(TrialBalanceGroup).filter(
        TrialBalanceGroup.id == group_id,
        TrialBalanceGroup.is_deleted == False
    ).first()
    if not group:
        raise HTTPException(
            status_code=400,
            detail=f"Trial balance group {group_id} does not exist"
        )
    return group


def get_all(db: Session):
    return db.query(LedgerAccount).options(
        joinedload(LedgerAccount.trial_balance_group)
    ).filter(
        LedgerAccount.is_deleted == False
    ).order_by(LedgerAccount.account_name).all()


def get_by_id(db: Session, account_id: int):
    account = db.query(LedgerAccount).options(
        joinedload(LedgerAccount.trial_balance_group)
    ).filter(
        LedgerAccount.id == account_id,
        LedgerAccount.is_deleted == False
    ).first()
    if not account:
        raise HTTPException(
            status_code=404,
            detail=f"Ledger account {account_id} not found"
        )
    return account


def create(
    db: Session,
    data: LedgerAccountCreate,
    current_user_id: int
):
    # FK validation — check trial_balance_group exists
    if data.trial_balance_group_id is not None:
        _validate_tb_group(db, data.trial_balance_group_id)

    # Check duplicate name
    existing = db.query(LedgerAccount).filter(
        LedgerAccount.account_name == data.account_name,
        LedgerAccount.is_deleted == False
    ).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"Account '{data.account_name}' already exists"
        )

    account = LedgerAccount(
        account_name=data.account_name,
        city=data.city,
        opening_balance=data.opening_balance,
        opening_balance_type=data.opening_balance_type,
        closing_balance=data.closing_balance,
        closing_balance_type=data.closing_balance_type,
        trial_balance_group_id=data.trial_balance_group_id,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(account)
    try:
        db.commit()
        db.refresh(account)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Account name already exists"
        )

    # Reload with relationship
    return get_by_id(db, account.id)


def update(
    db: Session,
    account_id: int,
    data: LedgerAccountUpdate,
    current_user_id: int
):
    account = get_by_id(db, account_id)

    # FK validation — check trial_balance_group exists
    if data.trial_balance_group_id is not None:
        _validate_tb_group(db, data.trial_balance_group_id)

    if data.account_name is not None:
        # Check duplicate name — exclude current record
        existing = db.query(LedgerAccount).filter(
            LedgerAccount.account_name == data.account_name,
            LedgerAccount.is_deleted == False,
            LedgerAccount.id != account_id
        ).first()
        if existing:
            raise HTTPException(
                status_code=400,
                detail=f"Account '{data.account_name}' already exists"
            )
        account.account_name = data.account_name

    if data.city is not None:
        account.city = data.city
    if data.opening_balance is not None:
        account.opening_balance = data.opening_balance
    if data.opening_balance_type is not None:
        account.opening_balance_type = data.opening_balance_type
    if data.closing_balance is not None:
        account.closing_balance = data.closing_balance
    if data.closing_balance_type is not None:
        account.closing_balance_type = data.closing_balance_type
    if data.trial_balance_group_id is not None:
        account.trial_balance_group_id = data.trial_balance_group_id

    account.updated_by = current_user_id

    db.commit()
    return get_by_id(db, account_id)


def delete(
    db: Session,
    account_id: int,
    current_user_id: int
):
    account = get_by_id(db, account_id)

    # FK CONSTRAINT CHECK — schemes using this as collection_account
    from app.models.master.scheme import Scheme
    linked_collection = db.query(Scheme).filter(
        Scheme.collection_account_id == account_id,
        Scheme.is_deleted == False
    ).count()
    if linked_collection > 0:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot delete. {linked_collection} scheme(s) "
                   f"use this as collection account."
        )

    # FK CONSTRAINT CHECK — schemes using this as gift_account
    linked_gift = db.query(Scheme).filter(
        Scheme.gift_account_id == account_id,
        Scheme.is_deleted == False
    ).count()
    if linked_gift > 0:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot delete. {linked_gift} scheme(s) "
                   f"use this as gift account."
        )

    # FK CONSTRAINT CHECK — cheque books linked
    from app.models.master.cheque_book import ChequeBook
    linked_cheques = db.query(ChequeBook).filter(
        ChequeBook.bank_account_id == account_id,
        ChequeBook.is_deleted == False
    ).count()
    if linked_cheques > 0:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot delete. {linked_cheques} cheque book(s) "
                   f"are linked to this account."
        )

    # Safe to soft delete
    account.is_deleted = True
    account.updated_by = current_user_id
    db.commit()
    return {"message": f"Account '{account.account_name}' deleted successfully"}
