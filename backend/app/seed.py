from sqlalchemy.orm import Session
from .core.database import SessionLocal, engine, Base
from .models.models import User, Task, ActivityLog
from .core.security import get_password_hash
from datetime import datetime, timedelta

def seed_data():
    db = SessionLocal()
    
    # Create tables
    Base.metadata.create_all(bind=engine)
    
    # Create Admin User
    admin = db.query(User).filter(User.username == "admin").first()
    if not admin:
        admin = User(
            username="admin",
            email="admin@taskgravity.com",
            hashed_password=get_password_hash("admin123"),
            role="admin"
        )
        db.add(admin)
        db.commit()
        db.refresh(admin)
        print("Admin user created: admin / admin123")
    
    # Create Demo User
    demo = db.query(User).filter(User.username == "demo").first()
    if not demo:
        demo = User(
            username="demo",
            email="demo@taskgravity.com",
            hashed_password=get_password_hash("demo123"),
            role="user"
        )
        db.add(demo)
        db.commit()
        db.refresh(demo)
        print("Demo user created: demo / demo123")
    
    # Seed some tasks
    if db.query(Task).count() == 0:
        tasks = [
            Task(title="Design UI Mockups", description="Create high-fidelity mockups for Task Manager", status="Completed", priority="High", owner_id=demo.id, due_date=datetime.utcnow() - timedelta(days=2)),
            Task(title="Integrate Recharts", description="Implement analytics dashboard with charts", status="In Progress", priority="Medium", owner_id=demo.id, due_date=datetime.utcnow() + timedelta(days=3)),
            Task(title="Setup Backend Auth", description="Implement JWT and RBAC", status="Completed", priority="High", owner_id=demo.id, due_date=datetime.utcnow() - timedelta(days=5)),
            Task(title="Dockerize Application", description="Create Dockerfiles and Compose", status="Pending", priority="Low", owner_id=demo.id, due_date=datetime.utcnow() + timedelta(days=7)),
            Task(title="Unit Testing", description="Write Pytest for backend and React testing", status="Pending", priority="Medium", owner_id=demo.id, due_date=datetime.utcnow() + timedelta(days=10)),
        ]
        db.add_all(tasks)
        db.commit()
        print("Seed tasks created.")

    db.close()

if __name__ == "__main__":
    seed_data()
