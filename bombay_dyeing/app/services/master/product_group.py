from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.product_group import ProductGroup
from app.schemas.master.product_group import (
    ProductGroupCreate,
    ProductGroupUpdate
)


def get_all(db: Session):
    return db.query(ProductGroup).filter(
        ProductGroup.is_deleted == False
    ).order_by(ProductGroup.group_name).all()


def get_by_id(db: Session, group_id: int):
    group = db.query(ProductGroup).filter(
        ProductGroup.id == group_id,
        ProductGroup.is_deleted == False
    ).first()
    if not group:
        raise HTTPException(
            status_code=404,
            detail=f"Product group {group_id} not found"
        )
    return group


def create(
    db: Session,
    data: ProductGroupCreate,
    current_user_id: int
):
    existing = db.query(ProductGroup).filter(
        ProductGroup.group_name == data.group_name,
        ProductGroup.is_deleted == False
    ).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"Product group '{data.group_name}' already exists"
        )

    group = ProductGroup(
        group_name=data.group_name,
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
            detail="Product group name already exists"
        )
    return group


def update(
    db: Session,
    group_id: int,
    data: ProductGroupUpdate,
    current_user_id: int
):
    group = get_by_id(db, group_id)

    if data.group_name is not None:
        existing = db.query(ProductGroup).filter(
            ProductGroup.group_name == data.group_name,
            ProductGroup.is_deleted == False,
            ProductGroup.id != group_id
        ).first()
        if existing:
            raise HTTPException(
                status_code=400,
                detail=f"Product group '{data.group_name}' already exists"
            )
        group.group_name = data.group_name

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

    # FK CONSTRAINT CHECK — sub_groups using this product group
    from app.models.master.sub_group import SubGroup
    linked_sub_groups = db.query(SubGroup).filter(
        SubGroup.product_group_id == group_id,
        SubGroup.is_deleted == False
    ).count()
    if linked_sub_groups > 0:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot delete. {linked_sub_groups} sub group(s) "
                   f"are linked to this product group."
        )

    # FK CONSTRAINT CHECK — items using this product group
    from app.models.master.item import Item
    linked_items = db.query(Item).filter(
        Item.product_group_id == group_id,
        Item.is_deleted == False
    ).count()
    if linked_items > 0:
        raise HTTPException(
            status_code=400,
            detail=f"Cannot delete. {linked_items} item(s) "
                   f"are linked to this product group."
        )

    group.is_deleted = True
    group.updated_by = current_user_id
    db.commit()
    return {"message": f"Product group '{group.group_name}' deleted successfully"}
