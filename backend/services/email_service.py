import smtplib
import os

from email.mime.text import MIMEText
from dotenv import load_dotenv

# LOAD ENV VARIABLES
load_dotenv()

EMAIL_USER = os.getenv("EMAIL_USER")
EMAIL_PASS = os.getenv("EMAIL_PASS")

def send_email(
    to_email: str,
    subject: str,
    body: str
):

    try:

        print("EMAIL USER:", EMAIL_USER)

        msg = MIMEText(body)

        msg["Subject"] = subject
        msg["From"] = EMAIL_USER
        msg["To"] = to_email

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

        return {
            "status": "success",
            "message": "Email Sent Successfully 🚀"
        }

    except Exception as e:

        print("EMAIL ERROR:", str(e))

        return {
            "status": "error",
            "message": str(e)
        }