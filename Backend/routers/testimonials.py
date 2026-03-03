from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud, models, schemas
from database import get_db

router = APIRouter(
    prefix="/testimonials",
    tags=["testimonials"],
    responses={404: {"description": "Not found"}},
)

@router.get("/", response_model=List[schemas.Testimonial])
def read_testimonials(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    testimonials = crud.get_testimonials(db, skip=skip, limit=limit)
    return testimonials

@router.post("/", response_model=schemas.Testimonial)
def create_testimonial(testimonial: schemas.TestimonialCreate, db: Session = Depends(get_db)):
    return crud.create_testimonial(db=db, testimonial=testimonial)

@router.put("/{testimonial_id}", response_model=schemas.Testimonial)
def update_testimonial(testimonial_id: int, testimonial: schemas.TestimonialCreate, db: Session = Depends(get_db)):
    db_testimonial = crud.update_testimonial(db, testimonial_id=testimonial_id, testimonial=testimonial)
    if db_testimonial is None:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return db_testimonial

@router.delete("/{testimonial_id}", response_model=schemas.Testimonial)
def delete_testimonial(testimonial_id: int, db: Session = Depends(get_db)):
    db_testimonial = crud.delete_testimonial(db, testimonial_id=testimonial_id)
    if db_testimonial is None:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return db_testimonial
