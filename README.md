# 🚀 AutoMail.ai: Email Automation & Reminder System

Hey there! 👋 I'm **Shravani Hande**, and I built **AutoMail.ai** to solve a problem we all face: the manual grind of sending repetitive emails. Whether it's a class reminder, a payment nudge, or a meeting alert, this system handles the heavy lifting so you can focus on what matters.

---

## 📖 1. Project Overview

### **The Problem**
In many organizations (Startups, HR, Education), teams waste hours manually tracking deadlines and sending follow-ups. Missing a single reminder can mean a missed payment, a no-show student, or a delayed project.

### **The Solution**
**AutoMail.ai** is a production-grade Python system that:
1.  **Schedules** automated emails (one-off or recurring).
2.  **Tracks** delivery status in real-time.
3.  **Visualizes** performance through a premium analytics dashboard.

---

## 💼 2. Industry Relevance
This project isn't just a script; it maps directly to skills needed in **Backend, DevOps, and Business Operations** roles:
- **Automation**: Job scheduling with RRULE (recurrence) logic.
- **Observability**: Real-time logging and status tracking.
- **Productivity**: Helping HR, Sales, and Support teams automate nudges and drip campaigns.

---

## 🛠️ 3. Tech Stack (Advanced Implementation)
I chose **Option C: Advanced** to demonstrate a modern, decoupled architecture:
- **Backend**: Python 3.11, FastAPI, SQLAlchemy (SQLite).
- **Automation**: `APScheduler` & Background Workers for time-sensitive dispatches.
- **Frontend**: Next.js 16 (App Router), Tailwind CSS v4, Recharts (Visuals).
- **Email**: SMTP (aiosmtplib) with Jinja2 for Markdown-to-HTML rendering.

---

## 📂 4. Folder Structure
```text
Email-Automation-Reminder-System/
├── backend/
│   ├── main.py            # FastAPI Entry & Demo Logic
│   ├── models.py          # Database Schemas (Contacts, Reminders, Messages)
│   ├── run_worker.py      # The "Brain" - Background Dispatch Engine
│   └── database.py        # SQLAlchemy Setup
├── frontend/
│   ├── app/               # Next.js Dashboard UI
│   ├── lib/api.ts         # Backend API Services
│   └── components/        # Premium UI Elements                
├── outputs/               # Project Screenshots & Reports
├── .env.example           # Template for secure SMTP setup
└── README.md              # Project Masterpiece
```

---

## 📸 5. Project Showcases

### **🎥 Video Walkthrough**
[![Watch the Demo](https://img.shields.io/badge/▶️-Watch_Project_Demo-blue?style=for-the-badge&logo=youtube&logoColor=white)](outputs/Demo.mp4)
*A complete walkthrough of the Email Automation System in action.*

### **Dashboard & Analytics**
![Dashboard Overview](outputs/2.%20Overview%20Dashboard.png)
*Live analytics tracking "Sent", "Failed", and "Scheduled" message status.*

### **System & Activity Tracking**
![System Tracker](outputs/3.%20System%20tracker.png)
*Detailed pulse trend and breakdown of system health.*

### **Management Modules**
| Campaign Management | Contact List |
|:---:|:---:|
| ![Campaigns](outputs/4.%20Campaign.png) | ![Contacts](outputs/7.%20Contacts.png) |

| Email Templates | Reminders & Scheduling |
|:---:|:---:|
| ![Templates](outputs/6.%20Email%20Templates.png) | ![Scheduling](outputs/5.%20Reminder%20and%20Schedule.png) |

### **Execution & Logging**
![Activity Logs](outputs/8.%20Activity%20logs.png)
*Real-time logs of every dispatched email.*

### **Settings & Health**
![Settings](outputs/9.%20Settings.png)
*SMTP configuration and automation worker status.*

---

## 🚀 6. Setup & Installation

### **Backend Setup**
1. Navigate to the backend: `cd backend`
2. Create venv: `python -m venv venv`
3. Activate: `./venv/Scripts/activate`
4. Install: `pip install -r requirements.txt`
5. Run API: `uvicorn main:app --reload`
6. Run Worker: `python run_worker.py` (In a separate terminal)

### **Frontend Setup**
1. Navigate to frontend: `cd frontend`
2. Install: `npm install`
3. Run: `npm run dev`
4. Open `http://localhost:3000`

---

## 📊 7. Virtual Simulation & Testing
**No real emails needed!** 
- Use the **"Quick Setup Demo"** button on the dashboard to instantly populate your database with dummy contacts, templates, and historical logs.
- The charts will immediately show "Sent" and "Failed" statistics for you to showcase.

---

### 👩‍💻 Developed by **Shravani Hande**

*Built with ❤️ for my portfolio. This project is my "Proof of Work" for Python Developer and Automation roles.*

🔗 **GitHub**: [Automated-Email-and-Reminder-System](https://github.com/shravani120625/Automated-Email-and-Reminder-System.git)  
🔗 **LinkedIn**: [Shravani Hande](https://www.linkedin.com/in/shravani-hande-a443ab331?utm_source=share_via&utm_content=profile&utm_medium=member_android)
