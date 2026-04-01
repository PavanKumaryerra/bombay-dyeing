from sqlalchemy.orm import Session, joinedload
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.cheque_book import ChequeBook
from app.models.master.ledger_account import LedgerAccount
from app.schemas.master.cheque_book import ChequeBookCreate, ChequeBookUpdate


def _validate_bank_account(db: Session, account_id: int):
    account = db.query(LedgerAccount).filter(
        LedgerAccount.id == account_id,
        LedgerAccount.is_deleted == False
    ).first()
    if not account:
        raise HTTPException(
            status_code=400,
            detail=f"Bank account (ledger account) {account_id} does not exist"
        )


def get_all(db: Session):
    return db.query(ChequeBook).options(
        joinedload(ChequeBook.bank_account)
    ).filter(
        ChequeBook.is_deleted == False
    ).order_by(ChequeBook.id).all()


def get_by_id(db: Session, cheque_book_id: int):
    cb = db.query(ChequeBook).options(
        joinedload(ChequeBook.bank_account)
    ).filter(
        ChequeBook.id == cheque_book_id,
        ChequeBook.is_deleted == False
    ).first()
    if not cb:
        raise HTTPException(
            status_code=404,
            detail=f"Cheque book {cheque_book_id} not found"
        )
    return cb


def create(
    db: Session,
    data: ChequeBookCreate,
    current_user_id: int
):
    _validate_bank_account(db, data.bank_account_id)

    # Check overlapping cheque ranges for the same bank account
    overlap = db.query(ChequeBook).filter(
        ChequeBook.bank_account_id == data.bank_account_id,
        ChequeBook.is_deleted == False,
        ChequeBook.cheque_from <= data.cheque_to,
        ChequeBook.cheque_to >= data.cheque_from
    ).first()
    if overlap:
        raise HTTPException(
            status_code=400,
            detail=f"Cheque range {data.cheque_from}-{data.cheque_to} "
                   f"overlaps with existing range "
                   f"{overlap.cheque_from}-{overlap.cheque_to}"
        )

    cb = ChequeBook(
        bank_account_id=data.bank_account_id,
        cheque_from=data.cheque_from,
        cheque_to=data.cheque_to,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(cb)
    try:
        db.commit()
        db.refresh(cb)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Failed to create cheque book"
        )
    return get_by_id(db, cb.id)


def update(
    db: Session,
    cheque_book_id: int,
    data: ChequeBookUpdate,
    current_user_id: int
):
    cb = get_by_id(db, cheque_book_id)

    if data.bank_account_id is not None:
        _validate_bank_account(db, data.bank_account_id)
        cb.bank_account_id = data.bank_account_id

    if data.cheque_from is not None:
        cb.cheque_from = data.cheque_from
    if data.cheque_to is not None:
        cb.cheque_to = data.cheque_to

    # Validate range after updates
    if cb.cheque_to < cb.cheque_from:
        raise HTTPException(
            status_code=400,
            detail="cheque_to must be >= cheque_from"
        )

    # Check overlapping cheque ranges (exclude self)
    overlap = db.query(ChequeBook).filter(
        ChequeBook.bank_account_id == cb.bank_account_id,
        ChequeBook.is_deleted == False,
        ChequeBook.id != cheque_book_id,
        ChequeBook.cheque_from <= cb.cheque_to,
        ChequeBook.cheque_to >= cb.cheque_from
    ).first()
    if overlap:
        raise HTTPException(
            status_code=400,
            detail=f"Cheque range {cb.cheque_from}-{cb.cheque_to} "
                   f"overlaps with existing range "
                   f"{overlap.cheque_from}-{overlap.cheque_to}"
        )

    cb.updated_by = current_user_id
    db.commit()
    return get_by_id(db, cheque_book_id)


def delete(
    db: Session,
    cheque_book_id: int,
    current_user_id: int
):
    cb = get_by_id(db, cheque_book_id)

    cb.is_deleted = True
    cb.updated_by = current_user_id
    db.commit()
    return {"message": f"Cheque book ({cb.cheque_from}-{cb.cheque_to}) deleted successfully"}
