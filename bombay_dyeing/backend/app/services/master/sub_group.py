from sqlalchemy.orm import Session, joinedload
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.sub_group import SubGroup
from app.models.master.product_group import ProductGroup
from app.schemas.master.sub_group import (
    SubGroupCreate,
    SubGroupUpdate
)


def _validate_product_group(db: Session, group_id: int):
    group = db.query(ProductGroup).filter(
        ProductGroup.id == group_id,
        ProductGroup.is_deleted == False
    ).first()
    if not group:
        raise HTTPException(
            status_code=400,
            detail=f"Product group {group_id} does not exist"
        )
    return group


def get_all(db: Session, product_group_id: int = None):
    query = db.query(SubGroup).options(
        joinedload(SubGroup.product_group)
    ).filter(
        SubGroup.is_deleted == False
    )
    if product_group_id is not None:
        query = query.filter(
            SubGroup.product_group_id == product_group_id
        )
    return query.order_by(SubGroup.sub_group_name).all()


def get_by_id(db: Session, sub_group_id: int):
    sub_group = db.query(SubGroup).options(
        joinedload(SubGroup.product_group)
    ).filter(
        SubGroup.id == sub_group_id,
        SubGroup.is_deleted == False
    ).first()
    if not sub_group:
        raise HTTPException(
            status_code=404,
            detail=f"Sub group {sub_group_id} not found"
        )
    return sub_group


def create(
    db: Session,
    data: SubGroupCreate,
    current_user_id: int
):
    if data.product_group_id is not None:
        _validate_product_group(db, data.product_group_id)

    # Check duplicate name within same product group
    existing = db.query(SubGroup).filter(
        SubGroup.sub_group_name == data.sub_group_name,
        SubGroup.product_group_id == data.product_group_id,
        SubGroup.is_deleted == False
    ).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"Sub group '{data.sub_group_name}' already exists "
                   f"in this product group"
        )

    sub_group = SubGroup(
        sub_group_name=data.sub_group_name,
        product_group_id=data.product_group_id,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(sub_group)
    try:
        db.commit()
        db.refresh(sub_group)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Sub group already exists in this product group"
        )
    return get_by_id(db, sub_group.id)


def update(
    db: Session,
    sub_group_id: int,
    data: SubGroupUpdate,
    current_user_id: int
):
    sub_group = get_by_id(db, sub_group_id)

    if data.product_group_id is not None:
        _validate_product_group(db, data.product_group_id)

    if data.sub_group_name is not None:
        pg_id = data.product_group_id or sub_group.product_group_id
        existing = db.query(SubGroup).filter(
            SubGroup.sub_group_name == data.sub_group_name,
            SubGroup.product_group_id == pg_id,
            SubGroup.is_deleted == False,
            SubGroup.id != sub_group_id
        ).first()
        if existing:
            raise HTTPException(
                status_code=400,
                detail=f"Sub group '{data.sub_group_name}' already exists "
                       f"in this product group"
            )
        sub_group.sub_group_name = data.sub_group_name

    if data.product_group_id is not None:
        sub_group.product_group_id = data.product_group_id

    sub_group.updated_by = current_user_id
    db.commit()
    return get_by_id(db, sub_group_id)


def delete(
    db: Session,
    sub_group_id: int,
    current_user_id: int
):
    sub_group = get_by_id(db, sub_group_id)

    # FK CONSTRAINT CHECK — items using this sub group
    from app.models.master.item import Item
    linked_items = db.query(Item).filter(
        Item.sub_group_id == sub_group_id,
        Item.is_deleted == False
    ).count()
    if linked_items > 0:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot delete. {linked_items} item(s) "
                   f"are linked to this sub group."
        )

    sub_group.is_deleted = True
    sub_group.updated_by = current_user_id
    db.commit()
    return {"message": f"Sub group '{sub_group.sub_group_name}' deleted successfully"}
