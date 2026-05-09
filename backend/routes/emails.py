from fastapi import APIRouter
from services.email_service import send_email

router = APIRouter()

@router.post("/send")
async def send_test_email(to_email: str, subject: str, body: str):
    await send_email(to_email, subject, body)
    return {"message": "Email sent successfully"}