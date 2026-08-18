from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db
from app.models import models
from app.schemas import schemas

router = APIRouter()

@router.get("/", response_model=List[schemas.CruiseResponse])
def get_available_cruises(db: Session = Depends(get_db)):
    # Returns all cruises that have capacity left
    cruises = db.query(models.Cruise).filter(models.Cruise.capacity_left > 0).all()
    return cruises