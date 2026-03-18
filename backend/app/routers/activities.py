from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..core.database import get_db
from ..models.models import ActivityLog, User
from ..schemas.schemas import ActivityLogResponse
from .deps import get_current_user

router = APIRouter()

@router.get("/", response_model=List[ActivityLogResponse])
def get_activity_logs(
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Only Admin can see all logs, or users can see their own
    if current_user.role == "admin":
        return db.query(ActivityLog).offset(skip).limit(limit).all()
        
    return db.query(ActivityLog).filter(ActivityLog.user_id == current_user.id).offset(skip).limit(limit).all()
