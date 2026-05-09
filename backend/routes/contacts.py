from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models import Contact
from schemas import ContactCreate, ContactOut

router = APIRouter()

# CREATE CONTACT
@router.post("/", response_model=ContactOut)
def create_contact(contact: ContactCreate, db: Session = Depends(get_db)):
    new_contact = Contact(
        email=contact.email,
        name=contact.name
    )

    db.add(new_contact)
    db.commit()
    db.refresh(new_contact)

    return new_contact


# GET ALL CONTACTS
@router.get("/", response_model=list[ContactOut])
def get_contacts(db: Session = Depends(get_db)):
    return db.query(Contact).all()