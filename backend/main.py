from fastapi import FastAPI, Depends
from database import engine
from models import Complaint
from config import settings
from routes import users, complaints
from sqlalchemy.orm import Session
from database import get_db
from models import Base
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


Base.metadata.create_all(bind=engine)

app.include_router(users.router)
app.include_router(complaints.router)

@app.get("/")
def root():
    return {"message": "Complaint Management System Running"}

# @app.get("/complaints/")
# def read_complaints(db: Session = Depends(get_db)):
#     return db.query(Complaint).all()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)