from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models

router = APIRouter(prefix="/complaints", tags=["Complaints"])

@router.post("/")
def create_complaint(
    title: str,
    description: str,
    user_id: int,
    db: Session = Depends(get_db)
):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    complaint = models.Complaint(
        title=title,
        description=description,
        user_id=user_id
    )
    db.add(complaint)
    db.commit()
    db.refresh(complaint)
    return complaint


@router.get("/")
def get_complaints(db: Session = Depends(get_db)):
    return db.query(models.Complaint).all()
