import asyncio, os, sys
import datetime as dt
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# Add parent dir to path so we can import src modules
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from src.mailer import Mailer
from src.scheduler import plan_next_fires, dispatch_due
from dotenv import load_dotenv

load_dotenv()

engine = create_engine("sqlite:///./email_automation.db", future=True)
Session = sessionmaker(bind=engine)

async def main():
    mailer = Mailer(
        host=os.getenv("SMTP_HOST", "smtp.gmail.com"),
        port=int(os.getenv("SMTP_PORT", "465")),
        username=os.getenv("SMTP_USER", ""),
        password=os.getenv("SMTP_PASS", ""),
        use_tls=True
    )
    print("Worker started. Ticking every 15 seconds...")
    while True:
        now = dt.datetime.utcnow()
        with engine.begin() as db:
            await plan_next_fires(db, now)
            await dispatch_due(db, mailer, now)
        await asyncio.sleep(15)

if __name__ == "__main__":
    asyncio.run(main())
