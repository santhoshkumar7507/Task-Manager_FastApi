from fastapi import BackgroundTasks
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from ..models.models import Task, User
from ..core.config import settings

def send_email_notification(email: str, subject: str, body: str):
    # Mock email sending function
    print(f"Sending email to {email}")
    print(f"Subject: {subject}")
    print(f"Body: {body}")
    # In a real app, use fastapi-mail or any SMTP library here

def check_task_reminders(db: Session, background_tasks: BackgroundTasks):
    tasks = db.query(Task).filter(
        Task.due_date <= datetime.utcnow() + timedelta(hours=24),
        Task.status != "Completed"
    ).all()
    
    for task in tasks:
        owner = db.query(User).filter(User.id == task.owner_id).first()
        if owner and owner.email:
            subject = f"Reminder: Task '{task.title}' is due soon!"
            body = f"Hello {owner.username},\n\nYour task '{task.title}' is due at {task.due_date}.\n\nPlease complete it on time.\n\nBest,\nTask Manager"
            background_tasks.add_task(send_email_notification, owner.email, subject, body)
