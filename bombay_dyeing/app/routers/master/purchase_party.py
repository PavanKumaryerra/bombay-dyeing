from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.schemas.master.purchase_party import (
    PurchasePartyCreate,
    PurchasePartyUpdate,
    PurchasePartyResponse
)
from app.services.master import purchase_party as service
from app.utils.auth import get_current_user, require_admin
from app.models.user import User

router = APIRouter(
    prefix="/api/master/purchase-parties",
    tags=["Master — Purchase Parties"]
)


@router.get(
    "/",
    response_model=List[PurchasePartyResponse]
)
def list_parties(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_all(db)


@router.get(
    "/{party_id}",
    response_model=PurchasePartyResponse
)
def get_party(
    party_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return service.get_by_id(db, party_id)


@router.post(
    "/",
    response_model=PurchasePartyResponse,
    status_code=201
)
def create_party(
    data: PurchasePartyCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.create(db, data, current_user.id)


@router.put(
    "/{party_id}",
    response_model=PurchasePartyResponse
)
def update_party(
    party_id: int,
    data: PurchasePartyUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.update(db, party_id, data, current_user.id)


@router.delete("/{party_id}")
def delete_party(
    party_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_admin)
):
    return service.delete(db, party_id, current_user.id)
