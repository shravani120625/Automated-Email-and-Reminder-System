from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from database import Base
import datetime
import uuid

def generate_uuid():
    return str(uuid.uuid4())

class Contact(Base):
    __tablename__ = "contacts"

    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String)
    email = Column(String, unique=True)
    timezone = Column(String, default="Asia/Kolkata")
    unsubscribed = Column(Boolean, default=False)

class Template(Base):
    __tablename__ = "templates"

    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String, unique=True)
    subject = Column(String)
    body_md = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class Campaign(Base):
    __tablename__ = "campaigns"

    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String)
    template_id = Column(String, ForeignKey("templates.id"))
    sender_name = Column(String)
    sender_email = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    template = relationship("Template")

class Reminder(Base):
    __tablename__ = "reminders"

    id = Column(String, primary_key=True, default=generate_uuid)
    title = Column(String)
    contact_id = Column(String, ForeignKey("contacts.id"))
    campaign_id = Column(String, ForeignKey("campaigns.id"))
    start_at_utc = Column(DateTime)
    rrule = Column(String, nullable=True)
    active = Column(Boolean, default=True)
    last_fired_at_utc = Column(DateTime, nullable=True)

    contact = relationship("Contact")
    campaign = relationship("Campaign")

class Message(Base):
    __tablename__ = "messages"

    id = Column(String, primary_key=True, default=generate_uuid)
    campaign_id = Column(String, ForeignKey("campaigns.id"))
    contact_id = Column(String, ForeignKey("contacts.id"))
    scheduled_at_utc = Column(DateTime, index=True)
    sent_at_utc = Column(DateTime, nullable=True)
    provider_msg_id = Column(String, nullable=True)
    status = Column(String, index=True) # 'scheduled'|'sent'|'failed'|'bounced'|'opened'|'clicked'
    subject = Column(String, nullable=True)
    body_rendered_html = Column(String, nullable=True)
    error = Column(String, nullable=True)

    contact = relationship("Contact")
    campaign = relationship("Campaign")