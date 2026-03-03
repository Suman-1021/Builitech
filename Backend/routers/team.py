from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud, models, schemas
from database import get_db

router = APIRouter(
    prefix="/team",
    tags=["team"],
    responses={404: {"description": "Not found"}},
)

@router.get("/", response_model=List[schemas.TeamMember])
def read_team_members(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    members = crud.get_team_members(db, skip=skip, limit=limit)
    return members

@router.post("/", response_model=schemas.TeamMember)
def create_team_member(member: schemas.TeamMemberCreate, db: Session = Depends(get_db)):
    return crud.create_team_member(db=db, member=member)

@router.put("/{member_id}", response_model=schemas.TeamMember)
def update_team_member(member_id: int, member: schemas.TeamMemberCreate, db: Session = Depends(get_db)):
    # member_data = member.dict(exclude_unset=True)
    db_member = crud.update_team_member(db, member_id=member_id, member=member)
    if db_member is None:
        raise HTTPException(status_code=404, detail="Team member not found")
    return db_member

@router.delete("/{member_id}", response_model=schemas.TeamMember)
def delete_team_member(member_id: int, db: Session = Depends(get_db)):
    db_member = crud.delete_team_member(db, member_id=member_id)
    if db_member is None:
        raise HTTPException(status_code=404, detail="Team member not found")
    return db_member
