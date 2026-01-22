from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
import models

router = APIRouter(prefix="/users", tags=["Users"])

@router.post("/")
def create_user(name: str, email: str, password: str, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(models.User.email == email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = models.User(
        name=name,
        email=email,
        password=password,  # hash later when you add auth
        role="user"
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.get("/")
def get_users(db: Session = Depends(get_db)):
    return db.query(models.User).all()
