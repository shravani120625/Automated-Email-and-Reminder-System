from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class ContactBase(BaseModel):
    name: str
    email: str
    timezone: str = "Asia/Kolkata"

class ContactCreate(ContactBase):
    pass

class ContactResponse(ContactBase):
    id: str
    unsubscribed: bool

    class Config:
        from_attributes = True

class TemplateBase(BaseModel):
    name: str
    subject: str
    body_md: str

class TemplateCreate(TemplateBase):
    pass

class TemplateResponse(TemplateBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

class CampaignBase(BaseModel):
    name: str
    template_id: str
    sender_name: str
    sender_email: str

class CampaignCreate(CampaignBase):
    pass

class CampaignResponse(CampaignBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

class ReminderBase(BaseModel):
    title: str
    contact_id: str
    campaign_id: str
    start_at_utc: datetime
    rrule: Optional[str] = None

class ReminderCreate(ReminderBase):
    pass

class ReminderResponse(ReminderBase):
    id: str
    active: bool
    last_fired_at_utc: Optional[datetime] = None

    class Config:
        from_attributes = True