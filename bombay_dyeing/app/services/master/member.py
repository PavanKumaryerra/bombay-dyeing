from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from sqlalchemy import or_
from fastapi import HTTPException
from app.models.master.member import Member
from app.schemas.master.member import MemberCreate, MemberUpdate


def _generate_member_code(db: Session) -> str:
    """Generate next member code: MEM000001, MEM000002, ..."""
    last = db.query(Member).order_by(Member.id.desc()).first()
    next_num = (last.id + 1) if last else 1
    return f"MEM{next_num:06d}"


def get_all(db: Session):
    return db.query(Member).filter(
        Member.is_deleted == False
    ).order_by(Member.member_name).all()


def search(db: Session, q: str):
    """Search members by name, code, or sms number."""
    pattern = f"%{q}%"
    return db.query(Member).filter(
        Member.is_deleted == False,
        or_(
            Member.member_name.ilike(pattern),
            Member.member_code.ilike(pattern),
            Member.sms_number.ilike(pattern)
        )
    ).order_by(Member.member_name).all()


def get_by_id(db: Session, member_id: int):
    member = db.query(Member).filter(
        Member.id == member_id,
        Member.is_deleted == False
    ).first()
    if not member:
        raise HTTPException(
            status_code=404,
            detail=f"Member {member_id} not found"
        )
    return member


def create(
    db: Session,
    data: MemberCreate,
    current_user_id: int
):
    member_code = _generate_member_code(db)

    member = Member(
        member_code=member_code,
        member_name=data.member_name,
        address_line1=data.address_line1,
        address_line2=data.address_line2,
        address_line3=data.address_line3,
        city=data.city,
        sms_number=data.sms_number,
        phone=data.phone,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(member)
    try:
        db.commit()
        db.refresh(member)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=400,
            detail="Member code conflict, please try again"
        )
    return member


def update(
    db: Session,
    member_id: int,
    data: MemberUpdate,
    current_user_id: int
):
    member = get_by_id(db, member_id)

    if data.member_name is not None:
        member.member_name = data.member_name
    if data.address_line1 is not None:
        member.address_line1 = data.address_line1
    if data.address_line2 is not None:
        member.address_line2 = data.address_line2
    if data.address_line3 is not None:
        member.address_line3 = data.address_line3
    if data.city is not None:
        member.city = data.city
    if data.sms_number is not None:
        member.sms_number = data.sms_number
    if data.phone is not None:
        member.phone = data.phone

    member.updated_by = current_user_id
    db.commit()
    db.refresh(member)
    return member


def delete(
    db: Session,
    member_id: int,
    current_user_id: int
):
    member = get_by_id(db, member_id)

    # FK CONSTRAINT CHECK — scheme joinings
    # SchemeJoining model doesn't exist yet, skip for now
    # TODO: uncomment when SchemeJoining model is created
    # from app.models.daily.scheme_joining import SchemeJoining
    # linked = db.query(SchemeJoining).filter(
    #     SchemeJoining.member_id == member_id,
    #     SchemeJoining.is_deleted == False
    # ).count()
    # if linked > 0:
    #     raise HTTPException(
    #         status_code=400,
    #         detail=f"Cannot delete. {linked} scheme joining(s) "
    #                f"are linked to this member."
    #     )

    member.is_deleted = True
    member.updated_by = current_user_id
    db.commit()
    return {"message": f"Member '{member.member_name}' deleted successfully"}
