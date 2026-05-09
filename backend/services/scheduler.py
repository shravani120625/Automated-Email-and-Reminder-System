from apscheduler.schedulers.background import BackgroundScheduler
from services.email_service import send_email
from database import SessionLocal
from models import Campaign, Contact
from datetime import datetime

scheduler = BackgroundScheduler()


def send_campaign(campaign_id: int):
    db = SessionLocal()
    campaign = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    contacts = db.query(Contact).all()

    for c in contacts:
        import asyncio
        asyncio.run(send_email(c.email, campaign.subject, campaign.content))


def start_scheduler():
    scheduler.start()