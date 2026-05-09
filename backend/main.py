from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import engine, get_db, Base
import models
import schemas
import uuid
import datetime

# CREATE DATABASE TABLES
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Email Automation & Reminder System"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Email Automation Backend Running 🚀"}

# --- CONTACTS ---
from fastapi import HTTPException
from sqlalchemy.exc import IntegrityError

@app.post("/contacts/", response_model=schemas.ContactResponse)
def create_contact(contact: schemas.ContactCreate, db: Session = Depends(get_db)):
    db_contact = models.Contact(**contact.model_dump())
    db.add(db_contact)
    try:
        db.commit()
        db.refresh(db_contact)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="Email already exists.")
    return db_contact

@app.get("/contacts/", response_model=list[schemas.ContactResponse])
def get_contacts(db: Session = Depends(get_db)):
    return db.query(models.Contact).all()

@app.delete("/contacts/{contact_id}")
def delete_contact(contact_id: int, db: Session = Depends(get_db)):
    contact = db.query(models.Contact).filter(models.Contact.id == contact_id).first()
    if contact:
        db.delete(contact)
        db.commit()
    return {"status": "success"}

# --- TEMPLATES ---
@app.post("/templates/", response_model=schemas.TemplateResponse)
def create_template(template: schemas.TemplateCreate, db: Session = Depends(get_db)):
    db_template = models.Template(**template.model_dump())
    db.add(db_template)
    db.commit()
    db.refresh(db_template)
    return db_template

@app.get("/templates/", response_model=list[schemas.TemplateResponse])
def get_templates(db: Session = Depends(get_db)):
    return db.query(models.Template).all()

@app.delete("/templates/{template_id}")
def delete_template(template_id: str, db: Session = Depends(get_db)):
    db.query(models.Template).filter(models.Template.id == template_id).delete()
    db.commit()
    return {"status": "success"}

# --- CAMPAIGNS ---
@app.post("/campaigns/", response_model=schemas.CampaignResponse)
def create_campaign(campaign: schemas.CampaignCreate, db: Session = Depends(get_db)):
    db_campaign = models.Campaign(**campaign.model_dump())
    db.add(db_campaign)
    db.commit()
    db.refresh(db_campaign)
    return db_campaign

@app.get("/campaigns/", response_model=list[schemas.CampaignResponse])
def get_campaigns(db: Session = Depends(get_db)):
    return db.query(models.Campaign).all()

@app.delete("/campaigns/{campaign_id}")
def delete_campaign(campaign_id: str, db: Session = Depends(get_db)):
    db.query(models.Campaign).filter(models.Campaign.id == campaign_id).delete()
    db.commit()
    return {"status": "success"}

# --- REMINDERS ---
@app.post("/reminders/", response_model=schemas.ReminderResponse)
def create_reminder(reminder: schemas.ReminderCreate, db: Session = Depends(get_db)):
    db_reminder = models.Reminder(**reminder.model_dump())
    db.add(db_reminder)
    db.commit()
    db.refresh(db_reminder)
    return db_reminder

@app.get("/reminders/", response_model=list[schemas.ReminderResponse])
def get_reminders(db: Session = Depends(get_db)):
    return db.query(models.Reminder).all()

@app.delete("/reminders/{reminder_id}")
def delete_reminder(reminder_id: str, db: Session = Depends(get_db)):
    db.query(models.Reminder).filter(models.Reminder.id == reminder_id).delete()
    db.commit()
    return {"status": "success"}

# --- MESSAGES ---
@app.get("/messages/")
def get_messages(db: Session = Depends(get_db)):
    return db.query(models.Message).all()

@app.delete("/messages/")
def clear_messages(db: Session = Depends(get_db)):
    db.query(models.Message).delete()
    db.commit()
    return {"status": "success", "message": "All logs cleared."}

@app.post("/demo/")
def create_full_demo(db: Session = Depends(get_db)):
    # 1. Clear existing to avoid clutter
    db.query(models.Message).delete()
    db.query(models.Reminder).delete()
    db.query(models.Campaign).delete()
    db.query(models.Template).delete()
    db.query(models.Contact).delete()
    
    # 2. Create Contacts
    c1 = models.Contact(name="Alice Smith", email="alice@demo.com")
    c2 = models.Contact(name="Bob Jones", email="bob@demo.com")
    c3 = models.Contact(name="Charlie Brown", email="charlie@demo.com")
    db.add_all([c1, c2, c3])
    db.flush()
    
    # 3. Create Template
    t = models.Template(name="Welcome Pack", subject="Welcome to ZenithMail!", body_md="Hi {{name}}, welcome!")
    db.add(t)
    db.flush()
    
    # 4. Create Campaign
    camp = models.Campaign(name="Onboarding 2024", template_id=t.id, sender_name="AutoMail", sender_email="system@automail.ai")
    db.add(camp)
    db.flush()
    
    # 5. Create Messages (Activity)
    now = datetime.datetime.utcnow()
    m1 = models.Message(id=str(uuid.uuid4()), campaign_id=camp.id, contact_id=c1.id, status="sent", scheduled_at_utc=now, sent_at_utc=now)
    m2 = models.Message(id=str(uuid.uuid4()), campaign_id=camp.id, contact_id=c2.id, status="sent", scheduled_at_utc=now, sent_at_utc=now)
    m3 = models.Message(id=str(uuid.uuid4()), campaign_id=camp.id, contact_id=c3.id, status="failed", scheduled_at_utc=now, error="SMTP Connection Timeout")
    m4 = models.Message(id=str(uuid.uuid4()), campaign_id=camp.id, contact_id=c1.id, status="scheduled", scheduled_at_utc=now + datetime.timedelta(hours=2))
    
    db.add_all([m1, m2, m3, m4])
    
    # 6. Create Reminder
    rem = models.Reminder(title="Follow up", contact_id=c1.id, campaign_id=camp.id, start_at_utc=now + datetime.timedelta(days=1))
    db.add(rem)
    
    db.commit()
    return {"status": "success", "message": "Full demo data generated."}
