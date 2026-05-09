from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models import EmailLog

router = APIRouter()


@router.get("/")
def get_logs(
    db: Session = Depends(get_db)
):
    logs = db.query(EmailLog).all()

    return logs