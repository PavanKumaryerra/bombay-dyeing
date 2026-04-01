from sqlalchemy.orm import Session, joinedload
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.scheme import Scheme
from app.models.master.ledger_account import LedgerAccount
from app.schemas.master.scheme import SchemeCreate, SchemeUpdate


def _validate_ledger_account(db: Session, account_id: int):
    account = db.query(LedgerAccount).filter(
        LedgerAccount.id == account_id,
        LedgerAccount.is_deleted == False
    ).first()
    if not account:
        raise HTTPException(
            status_code=400,
            detail=f"Ledger account {account_id} does not exist"
        )


def get_all(db: Session):
    return db.query(Scheme).options(
        joinedload(Scheme.collection_account),
        joinedload(Scheme.gift_account)
    ).filter(
        Scheme.is_deleted == False
    ).order_by(Scheme.scheme_name).all()


def get_by_id(db: Session, scheme_id: int):
    scheme = db.query(Scheme).options(
        joinedload(Scheme.collection_account),
        joinedload(Scheme.gift_account)
    ).filter(
        Scheme.id == scheme_id,
        Scheme.is_deleted == False
    ).first()
    if not scheme:
        raise HTTPException(
            status_code=404,
            detail=f"Scheme {scheme_id} not found"
        )
    return scheme


def create(
    db: Session,
    data: SchemeCreate,
    current_user_id: int
):
    if data.collection_account_id is not None:
        _validate_ledger_account(db, data.collection_account_id)
    if data.gift_account_id is not None:
        _validate_ledger_account(db, data.gift_account_id)

    # Auto-calculate total_amount
    total_amount = data.number_of_installments * data.installment_amount

    existing = db.query(Scheme).filter(
        Scheme.scheme_name == data.scheme_name,
        Scheme.is_deleted == False
    ).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"Scheme '{data.scheme_name}' already exists"
        )

    scheme = Scheme(
        scheme_name=data.scheme_name,
        starting_date=data.starting_date,
        installment_period=data.installment_period,
        draw_date=data.draw_date,
        number_of_installments=data.number_of_installments,
        installment_amount=data.installment_amount,
        total_amount=total_amount,
        gift_amount=data.gift_amount,
        number_of_draws=data.number_of_draws,
        collection_account_id=data.collection_account_id,
        gift_account_id=data.gift_account_id,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(scheme)
    try:
        db.commit()
        db.refresh(scheme)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Scheme name already exists"
        )
    return get_by_id(db, scheme.id)


def update(
    db: Session,
    scheme_id: int,
    data: SchemeUpdate,
    current_user_id: int
):
    scheme = get_by_id(db, scheme_id)

    if data.collection_account_id is not None:
        _validate_ledger_account(db, data.collection_account_id)
    if data.gift_account_id is not None:
        _validate_ledger_account(db, data.gift_account_id)

    if data.scheme_name is not None:
        existing = db.query(Scheme).filter(
            Scheme.scheme_name == data.scheme_name,
            Scheme.is_deleted == False,
            Scheme.id != scheme_id
        ).first()
        if existing:
            raise HTTPException(
                status_code=400,
                detail=f"Scheme '{data.scheme_name}' already exists"
            )
        scheme.scheme_name = data.scheme_name

    if data.starting_date is not None:
        scheme.starting_date = data.starting_date
    if data.installment_period is not None:
        scheme.installment_period = data.installment_period
    if data.draw_date is not None:
        scheme.draw_date = data.draw_date
    if data.number_of_installments is not None:
        scheme.number_of_installments = data.number_of_installments
    if data.installment_amount is not None:
        scheme.installment_amount = data.installment_amount
    if data.gift_amount is not None:
        scheme.gift_amount = data.gift_amount
    if data.number_of_draws is not None:
        scheme.number_of_draws = data.number_of_draws
    if data.collection_account_id is not None:
        scheme.collection_account_id = data.collection_account_id
    if data.gift_account_id is not None:
        scheme.gift_account_id = data.gift_account_id

    # Recalculate total_amount if either value changed
    scheme.total_amount = (
        scheme.number_of_installments * scheme.installment_amount
    )

    scheme.updated_by = current_user_id
    db.commit()
    return get_by_id(db, scheme_id)


def delete(
    db: Session,
    scheme_id: int,
    current_user_id: int
):
    scheme = get_by_id(db, scheme_id)

    # FK CONSTRAINT CHECK — scheme joinings
    # SchemeJoining model doesn't exist yet, skip for now
    # TODO: uncomment when SchemeJoining model is created
    # from app.models.daily.scheme_joining import SchemeJoining
    # linked = db.query(SchemeJoining).filter(
    #     SchemeJoining.scheme_id == scheme_id,
    #     SchemeJoining.is_deleted == False
    # ).count()
    # if linked > 0:
    #     raise HTTPException(
    #         status_code=400,
    #         detail=f"Cannot delete. {linked} member joining(s) "
    #                f"are linked to this scheme."
    #     )

    scheme.is_deleted = True
    scheme.updated_by = current_user_id
    db.commit()
    return {"message": f"Scheme '{scheme.scheme_name}' deleted successfully"}
