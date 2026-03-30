from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.trial_balance_group import TrialBalanceGroup
from app.schemas.master.trial_balance_group import (
    TrialBalanceGroupCreate,
    TrialBalanceGroupUpdate
)


def get_all(db: Session):
    return db.query(TrialBalanceGroup).filter(
        TrialBalanceGroup.is_deleted == False
    ).order_by(TrialBalanceGroup.group_name).all()


def get_by_id(db: Session, group_id: int):
    group = db.query(TrialBalanceGroup).filter(
        TrialBalanceGroup.id == group_id,
        TrialBalanceGroup.is_deleted == False
    ).first()
    if not group:
        raise HTTPException(
            status_code=404,
            detail=f"Trial balance group {group_id} not found"
        )
    return group


def create(
    db: Session,
    data: TrialBalanceGroupCreate,
    current_user_id: int
):
    # Check duplicate name
    existing = db.query(TrialBalanceGroup).filter(
        TrialBalanceGroup.group_name == data.group_name,
        TrialBalanceGroup.is_deleted == False
    ).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"Group '{data.group_name}' already exists"
        )
    group = TrialBalanceGroup(
        group_name=data.group_name,
        group_type=data.group_type,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(group)
    try:
        db.commit()
        db.refresh(group)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Group name already exists"
        )
    return group


def update(
    db: Session,
    group_id: int,
    data: TrialBalanceGroupUpdate,
    current_user_id: int
):
    group = get_by_id(db, group_id)

    if data.group_name is not None:
        # Check duplicate name — exclude current record
        existing = db.query(TrialBalanceGroup).filter(
            TrialBalanceGroup.group_name == data.group_name,
            TrialBalanceGroup.is_deleted == False,
            TrialBalanceGroup.id != group_id
        ).first()
        if existing:
            raise HTTPException(
                status_code=400,
                detail=f"Group '{data.group_name}' already exists"
            )
        group.group_name = data.group_name

    if data.group_type is not None:
        group.group_type = data.group_type

    group.updated_by = current_user_id

    db.commit()
    db.refresh(group)
    return group


def delete(
    db: Session,
    group_id: int,
    current_user_id: int
):
    group = get_by_id(db, group_id)

    # FK CONSTRAINT CHECK
    # Cannot delete if ledger_accounts are using this group
    from app.models.master.ledger_account import LedgerAccount
    linked_accounts = db.query(LedgerAccount).filter(
        LedgerAccount.trial_balance_group_id == group_id,
        LedgerAccount.is_deleted == False
    ).count()
    if linked_accounts > 0:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot delete. {linked_accounts} ledger account(s)"
                   f" are using this group. "
                   f"Reassign them first."
        )

    # Cannot delete if purchase_parties are using this group
    from app.models.master.purchase_party import PurchaseParty
    linked_purchase = db.query(PurchaseParty).filter(
        PurchaseParty.trial_balance_group_id == group_id,
        PurchaseParty.is_deleted == False
    ).count()
    if linked_purchase > 0:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot delete. {linked_purchase} purchase "
                   f"party/parties are using this group."
        )

    # Cannot delete if sale_parties are using this group
    from app.models.master.sale_party import SaleParty
    linked_sale = db.query(SaleParty).filter(
        SaleParty.trial_balance_group_id == group_id,
        SaleParty.is_deleted == False
    ).count()
    if linked_sale > 0:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot delete. {linked_sale} sale "
                   f"party/parties are using this group."
        )

    # Safe to soft delete
    group.is_deleted = True
    group.updated_by = current_user_id
    db.commit()
    return {"message": f"Group '{group.group_name}' deleted successfully"}
