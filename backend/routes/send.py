from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from dotenv import load_dotenv

import smtplib
import os

from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from database import get_db
from models import EmailLog

load_dotenv()

router = APIRouter()

EMAIL_USER = os.getenv("EMAIL_USER")
EMAIL_PASS = os.getenv("EMAIL_PASS")


@router.post("/send")
def send_email(
    to_email: str,
    subject: str,
    body: str,
    db: Session = Depends(get_db)
):
    try:
        msg = MIMEMultipart()

        msg["From"] = EMAIL_USER
        msg["To"] = to_email
        msg["Subject"] = subject

        msg.attach(MIMEText(body, "plain"))

        server = smtplib.SMTP(
            "smtp.gmail.com",
            587
        )

        server.starttls()

        server.login(
            EMAIL_USER,
            EMAIL_PASS
        )

        server.sendmail(
            EMAIL_USER,
            to_email,
            msg.as_string()
        )

        server.quit()

        # SAVE SUCCESS LOG
        log = EmailLog(
            to_email=to_email,
            subject=subject,
            status="SUCCESS"
        )

        db.add(log)
        db.commit()

        return {
            "message": "Email sent successfully 🚀"
        }

    except Exception as e:

        # SAVE FAILED LOG
        log = EmailLog(
            to_email=to_email,
            subject=subject,
            status="FAILED"
        )

        db.add(log)
        db.commit()

        return {
            "error": str(e)
        }