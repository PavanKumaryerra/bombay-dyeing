from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.master.cheque_book import (
    ChequeBookCreate,
    ChequeBookUpdate,
    ChequeBookResponse
)
from app.services.master import cheque_book as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/cheque-books",
    tags=["Master — Cheque Books"]
)


@router.get(
    "/",
    response_model=List[ChequeBookResponse]
)
def list_cheque_books(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_all(db)


@router.get(
    "/{cheque_book_id}",
    response_model=ChequeBookResponse
)
def get_cheque_book(
    cheque_book_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, cheque_book_id)


@router.post(
    "/",
    response_model=ChequeBookResponse,
    status_code=201
)
def create_cheque_book(
    data: ChequeBookCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{cheque_book_id}",
    response_model=ChequeBookResponse
)
def update_cheque_book(
    cheque_book_id: int,
    data: ChequeBookUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.update(db, cheque_book_id, data, current_user.id)


@router.delete("/{cheque_book_id}")
def delete_cheque_book(
    cheque_book_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.delete(db, cheque_book_id, current_user.id)
