from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException
from datetime import date
from app.models.master.reminder import Reminder
from app.schemas.master.reminder import ReminderCreate, ReminderUpdate


def get_all(db: Session, active_only: bool = False):
    query = db.query(Reminder).filter(
        Reminder.is_deleted == False
    )
    if active_only:
        today = date.today()
        query = query.filter(
            (Reminder.expiry_date == None) |
            (Reminder.expiry_date >= today)
        )
    return query.order_by(Reminder.reminder_date).all()


def get_by_id(db: Session, reminder_id: int):
    reminder = db.query(Reminder).filter(
        Reminder.id == reminder_id,
        Reminder.is_deleted == False
    ).first()
    if not reminder:
        raise HTTPException(
            status_code=404,
            detail=f"Reminder {reminder_id} not found"
        )
    return reminder


def create(
    db: Session,
    data: ReminderCreate,
    current_user_id: int
):
    reminder = Reminder(
        reminder_date=data.reminder_date,
        reminder_text=data.reminder_text,
        is_whatsapp=data.is_whatsapp,
        expiry_date=data.expiry_date,
        created_by=current_user_id,
        updated_by=current_user_id
    )
    db.add(reminder)
    db.commit()
    db.refresh(reminder)
    return reminder


def update(
    db: Session,
    reminder_id: int,
    data: ReminderUpdate,
    current_user_id: int
):
    reminder = get_by_id(db, reminder_id)

    if data.reminder_date is not None:
        reminder.reminder_date = data.reminder_date
    if data.reminder_text is not None:
        reminder.reminder_text = data.reminder_text
    if data.is_whatsapp is not None:
        reminder.is_whatsapp = data.is_whatsapp
    if data.expiry_date is not None:
        reminder.expiry_date = data.expiry_date

    reminder.updated_by = current_user_id
    db.commit()
    db.refresh(reminder)
    return reminder


def delete(
    db: Session,
    reminder_id: int,
    current_user_id: int
):
    reminder = get_by_id(db, reminder_id)

    reminder.is_deleted = True
    reminder.updated_by = current_user_id
    db.commit()
    return {"message": "Reminder deleted successfully"}
