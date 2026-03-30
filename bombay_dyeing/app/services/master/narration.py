from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.narration import Narration
from app.schemas.master.narration import NarrationCreate, NarrationUpdate


def get_all(db: Session):
    return db.query(Narration).filter(
        Narration.is_deleted == False
    ).order_by(Narration.narration_text).all()


def get_by_id(db: Session, narration_id: int):
    narration = db.query(Narration).filter(
        Narration.id == narration_id,
        Narration.is_deleted == False
    ).first()
    if not narration:
        raise HTTPException(
            status_code=404,
            detail=f"Narration {narration_id} not found"
        )
    return narration


def create(
    db: Session,
    data: NarrationCreate,
    current_user_id: int
):
    existing = db.query(Narration).filter(
        Narration.narration_text == data.narration_text,
        Narration.is_deleted == False
    ).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"Narration '{data.narration_text}' already exists"
        )

    narration = Narration(
        narration_text=data.narration_text,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(narration)
    try:
        db.commit()
        db.refresh(narration)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Narration text already exists"
        )
    return narration


def update(
    db: Session,
    narration_id: int,
    data: NarrationUpdate,
    current_user_id: int
):
    narration = get_by_id(db, narration_id)

    if data.narration_text is not None:
        existing = db.query(Narration).filter(
            Narration.narration_text == data.narration_text,
            Narration.is_deleted == False,
            Narration.id != narration_id
        ).first()
        if existing:
            raise HTTPException(
                status_code=400,
                detail=f"Narration '{data.narration_text}' already exists"
            )
        narration.narration_text = data.narration_text

    narration.updated_by = current_user_id
    db.commit()
    db.refresh(narration)
    return narration


def delete(
    db: Session,
    narration_id: int,
    current_user_id: int
):
    narration = get_by_id(db, narration_id)

    narration.is_deleted = True
    narration.updated_by = current_user_id
    db.commit()
    return {"message": f"Narration deleted successfully"}
