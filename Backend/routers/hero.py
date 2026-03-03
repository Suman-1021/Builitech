from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud, models, schemas
from database import get_db

router = APIRouter(
    prefix="/hero",
    tags=["hero"],
    responses={404: {"description": "Not found"}},
)

@router.get("/", response_model=schemas.Hero)
def read_hero(db: Session = Depends(get_db)):
    hero = crud.get_hero(db)
    if hero is None:
        # Return default if not found
        return {"title": "Default Title", "subtitle": "Default Subtitle", "primary_button_text": "Our Services", "secondary_button_text": "Contact Us", "image": ""}
    return hero

@router.post("/", response_model=schemas.Hero)
def create_hero(hero: schemas.HeroCreate, db: Session = Depends(get_db)):
    return crud.create_hero(db=db, hero=hero)
