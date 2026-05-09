from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models import Campaign

router = APIRouter()

# =========================
# CREATE CAMPAIGN
# =========================
@router.post("/")
def create_campaign(
    data: dict,
    db: Session = Depends(get_db)
):

    new_campaign = Campaign(
        title=data["title"],
        subject=data["subject"]
    )

    db.add(new_campaign)

    db.commit()

    db.refresh(new_campaign)

    return {
        "message": "Campaign Created Successfully 🚀",
        "data": {
            "id": new_campaign.id,
            "title": new_campaign.title,
            "subject": new_campaign.subject
        }
    }

# =========================
# GET ALL CAMPAIGNS
# =========================
@router.get("/")
def get_campaigns(
    db: Session = Depends(get_db)
):

    campaigns = db.query(Campaign).all()

    return campaigns