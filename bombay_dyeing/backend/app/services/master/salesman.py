from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.salesman import Salesman
from app.schemas.master.salesman import SalesmanCreate, SalesmanUpdate


def get_all(db: Session):
    return db.query(Salesman).filter(
        Salesman.is_deleted == False
    ).order_by(Salesman.name).all()


def get_by_id(db: Session, salesman_id: int):
    salesman = db.query(Salesman).filter(
        Salesman.id == salesman_id,
        Salesman.is_deleted == False
    ).first()
    if not salesman:
        raise HTTPException(
            status_code=404,
            detail=f"Salesman {salesman_id} not found"
        )
    return salesman


def create(
    db: Session,
    data: SalesmanCreate,
    current_user_id: int
):
    existing = db.query(Salesman).filter(
        Salesman.name == data.name,
        Salesman.is_deleted == False
    ).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"Salesman '{data.name}' already exists"
        )

    salesman = Salesman(
        name=data.name,
        general_sales_commission=data.general_sales_commission,
        scheme_sales_commission=data.scheme_sales_commission,
        offer_commission=data.offer_commission,
        other_commission=data.other_commission,
        monthly_target=data.monthly_target,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(salesman)
    try:
        db.commit()
        db.refresh(salesman)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Salesman name already exists"
        )
    return salesman


def update(
    db: Session,
    salesman_id: int,
    data: SalesmanUpdate,
    current_user_id: int
):
    salesman = get_by_id(db, salesman_id)

    if data.name is not None:
        existing = db.query(Salesman).filter(
            Salesman.name == data.name,
            Salesman.is_deleted == False,
            Salesman.id != salesman_id
        ).first()
        if existing:
            raise HTTPException(
                status_code=400,
                detail=f"Salesman '{data.name}' already exists"
            )
        salesman.name = data.name

    if data.general_sales_commission is not None:
        salesman.general_sales_commission = data.general_sales_commission
    if data.scheme_sales_commission is not None:
        salesman.scheme_sales_commission = data.scheme_sales_commission
    if data.offer_commission is not None:
        salesman.offer_commission = data.offer_commission
    if data.other_commission is not None:
        salesman.other_commission = data.other_commission
    if data.monthly_target is not None:
        salesman.monthly_target = data.monthly_target

    salesman.updated_by = current_user_id
    db.commit()
    db.refresh(salesman)
    return salesman


def delete(
    db: Session,
    salesman_id: int,
    current_user_id: int
):
    salesman = get_by_id(db, salesman_id)

    salesman.is_deleted = True
    salesman.updated_by = current_user_id
    db.commit()
    return {"message": f"Salesman '{salesman.name}' deleted successfully"}
