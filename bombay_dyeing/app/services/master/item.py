from sqlalchemy.orm import Session, joinedload
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from app.models.master.item import Item
from app.models.master.product_group import ProductGroup
from app.models.master.sub_group import SubGroup
from app.schemas.master.item import ItemCreate, ItemUpdate


def _generate_item_code(db: Session) -> str:
    """Generate next item code: ITM000001, ITM000002, ..."""
    last = db.query(Item).order_by(Item.id.desc()).first()
    next_num = (last.id + 1) if last else 1
    return f"ITM{next_num:06d}"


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


def _validate_sub_group(db: Session, sub_group_id: int):
    sg = db.query(SubGroup).filter(
        SubGroup.id == sub_group_id,
        SubGroup.is_deleted == False
    ).first()
    if not sg:
        raise HTTPException(
            status_code=400,
            detail=f"Sub group {sub_group_id} does not exist"
        )


def get_all(db: Session):
    return db.query(Item).options(
        joinedload(Item.product_group),
        joinedload(Item.sub_group)
    ).filter(
        Item.is_deleted == False
    ).order_by(Item.item_name).all()


def get_by_id(db: Session, item_id: int):
    item = db.query(Item).options(
        joinedload(Item.product_group),
        joinedload(Item.sub_group)
    ).filter(
        Item.id == item_id,
        Item.is_deleted == False
    ).first()
    if not item:
        raise HTTPException(
            status_code=404,
            detail=f"Item {item_id} not found"
        )
    return item


def create(
    db: Session,
    data: ItemCreate,
    current_user_id: int
):
    _validate_product_group(db, data.product_group_id)
    if data.sub_group_id is not None:
        _validate_sub_group(db, data.sub_group_id)

    item_code = _generate_item_code(db)

    item = Item(
        item_code=item_code,
        item_name=data.item_name,
        design=data.design,
        colour=data.colour,
        product_group_id=data.product_group_id,
        sub_group_id=data.sub_group_id,
        item_type=data.item_type,
        size=data.size,
        mrp=data.mrp,
        discount_amount=data.discount_amount,
        cost_price=data.cost_price,
        opening_qty=data.opening_qty,
        min_qty=data.min_qty,
        max_qty=data.max_qty,
        tax_percentage=data.tax_percentage,
        hsn_code=data.hsn_code,
        unit=data.unit,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(item)
    try:
        db.commit()
        db.refresh(item)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Item code conflict, please try again"
        )
    return get_by_id(db, item.id)


def update(
    db: Session,
    item_id: int,
    data: ItemUpdate,
    current_user_id: int
):
    item = get_by_id(db, item_id)

    if data.product_group_id is not None:
        _validate_product_group(db, data.product_group_id)
        item.product_group_id = data.product_group_id

    if data.sub_group_id is not None:
        _validate_sub_group(db, data.sub_group_id)
        item.sub_group_id = data.sub_group_id

    if data.item_name is not None:
        item.item_name = data.item_name
    if data.design is not None:
        item.design = data.design
    if data.colour is not None:
        item.colour = data.colour
    if data.item_type is not None:
        item.item_type = data.item_type
    if data.size is not None:
        item.size = data.size
    if data.mrp is not None:
        item.mrp = data.mrp
    if data.discount_amount is not None:
        item.discount_amount = data.discount_amount
    if data.cost_price is not None:
        item.cost_price = data.cost_price
    if data.opening_qty is not None:
        item.opening_qty = data.opening_qty
    if data.min_qty is not None:
        item.min_qty = data.min_qty
    if data.max_qty is not None:
        item.max_qty = data.max_qty
    if data.tax_percentage is not None:
        item.tax_percentage = data.tax_percentage
    if data.hsn_code is not None:
        item.hsn_code = data.hsn_code
    if data.unit is not None:
        item.unit = data.unit

    item.updated_by = current_user_id
    db.commit()
    return get_by_id(db, item_id)


def delete(
    db: Session,
    item_id: int,
    current_user_id: int
):
    item = get_by_id(db, item_id)

    item.is_deleted = True
    item.updated_by = current_user_id
    db.commit()
    return {"message": f"Item '{item.item_name}' deleted successfully"}
