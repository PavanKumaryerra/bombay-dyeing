from sqlalchemy.orm import Session, joinedload
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.purchase_party import PurchaseParty
from app.models.master.trial_balance_group import TrialBalanceGroup
from app.schemas.master.purchase_party import (
    PurchasePartyCreate,
    PurchasePartyUpdate
)


def _validate_tb_group(db: Session, group_id: int):
    group = db.query(TrialBalanceGroup).filter(
        TrialBalanceGroup.id == group_id,
        TrialBalanceGroup.is_deleted == False
    ).first()
    if not group:
        raise HTTPException(
            status_code=400,
            detail=f"Trial balance group {group_id} does not exist"
        )


def get_all(db: Session):
    return db.query(PurchaseParty).options(
        joinedload(PurchaseParty.trial_balance_group)
    ).filter(
        PurchaseParty.is_deleted == False
    ).order_by(PurchaseParty.name).all()


def get_by_id(db: Session, party_id: int):
    party = db.query(PurchaseParty).options(
        joinedload(PurchaseParty.trial_balance_group)
    ).filter(
        PurchaseParty.id == party_id,
        PurchaseParty.is_deleted == False
    ).first()
    if not party:
        raise HTTPException(
            status_code=404,
            detail=f"Purchase party {party_id} not found"
        )
    return party


def create(
    db: Session,
    data: PurchasePartyCreate,
    current_user_id: int
):
    if data.trial_balance_group_id is not None:
        _validate_tb_group(db, data.trial_balance_group_id)

    existing = db.query(PurchaseParty).filter(
        PurchaseParty.name == data.name,
        PurchaseParty.is_deleted == False
    ).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"Purchase party '{data.name}' already exists"
        )

    party = PurchaseParty(
        name=data.name,
        address=data.address,
        city=data.city,
        phone=data.phone,
        mobile=data.mobile,
        fax=data.fax,
        email=data.email,
        trial_balance_group_id=data.trial_balance_group_id,
        reference=data.reference,
        rc_number=data.rc_number,
        cst_number=data.cst_number,
        opening_balance=data.opening_balance,
        opening_balance_type=data.opening_balance_type,
        gstin=data.gstin,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(party)
    try:
        db.commit()
        db.refresh(party)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Purchase party name already exists"
        )
    return get_by_id(db, party.id)


def update(
    db: Session,
    party_id: int,
    data: PurchasePartyUpdate,
    current_user_id: int
):
    party = get_by_id(db, party_id)

    if data.trial_balance_group_id is not None:
        _validate_tb_group(db, data.trial_balance_group_id)

    if data.name is not None:
        existing = db.query(PurchaseParty).filter(
            PurchaseParty.name == data.name,
            PurchaseParty.is_deleted == False,
            PurchaseParty.id != party_id
        ).first()
        if existing:
            raise HTTPException(
                status_code=400,
                detail=f"Purchase party '{data.name}' already exists"
            )
        party.name = data.name

    if data.address is not None:
        party.address = data.address
    if data.city is not None:
        party.city = data.city
    if data.phone is not None:
        party.phone = data.phone
    if data.mobile is not None:
        party.mobile = data.mobile
    if data.fax is not None:
        party.fax = data.fax
    if data.email is not None:
        party.email = data.email
    if data.trial_balance_group_id is not None:
        party.trial_balance_group_id = data.trial_balance_group_id
    if data.reference is not None:
        party.reference = data.reference
    if data.rc_number is not None:
        party.rc_number = data.rc_number
    if data.cst_number is not None:
        party.cst_number = data.cst_number
    if data.opening_balance is not None:
        party.opening_balance = data.opening_balance
    if data.opening_balance_type is not None:
        party.opening_balance_type = data.opening_balance_type
    if data.gstin is not None:
        party.gstin = data.gstin

    party.updated_by = current_user_id
    db.commit()
    return get_by_id(db, party_id)


def delete(
    db: Session,
    party_id: int,
    current_user_id: int
):
    party = get_by_id(db, party_id)

    party.is_deleted = True
    party.updated_by = current_user_id
    db.commit()
    return {"message": f"Purchase party '{party.name}' deleted successfully"}
