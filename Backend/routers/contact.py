from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud, models, schemas
from database import get_db

router = APIRouter(
    prefix="/contact",
    tags=["contact"],
    responses={404: {"description": "Not found"}},
)

@router.get("/info", response_model=schemas.ContactInfo)
def read_contact_info(db: Session = Depends(get_db)):
    info = crud.get_contact_info(db)
    if info is None:
        return {"email": "info@example.com", "phone": "1234567890", "address": "123 Street"}
    return info

@router.post("/info", response_model=schemas.ContactInfo)
def create_contact_info(info: schemas.ContactInfoCreate, db: Session = Depends(get_db)):
    return crud.create_contact_info(db=db, contact=info)

@router.get("/messages", response_model=List[schemas.ContactMessage])
def read_messages(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    messages = crud.get_contact_messages(db, skip=skip, limit=limit)
    return messages

@router.post("/messages", response_model=schemas.ContactMessage)
def create_message(message: schemas.ContactMessageCreate, db: Session = Depends(get_db)):
    message_data = message.dict()
    message_data['read'] = False
    # Need to handle 'read' field since schema has it but create schema doesn't
    # Actually schema ContactMessageCreate doesn't have read, which is correct
    # The models.ContactMessage default is False
    return crud.create_contact_message(db=db, message=message)

@router.put("/messages/{message_id}/read", response_model=schemas.ContactMessage)
def mark_message_read(message_id: int, read: bool, db: Session = Depends(get_db)):
    db_message = crud.update_message_status(db, message_id=message_id, read=read)
    if db_message is None:
        raise HTTPException(status_code=404, detail="Message not found")
    return db_message
