from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.task import UnderwritingTask
from app.schemas.dashboard import DashboardResponse
from app.services.seed_data import BOT_STATUS, KPI_DATA

router = APIRouter()


@router.get("", response_model=DashboardResponse)
def get_dashboard(db: Session = Depends(get_db)) -> dict:
    tasks = list(db.scalars(select(UnderwritingTask)))
    if not tasks:
        return {"kpis": KPI_DATA, "bots": BOT_STATUS}

    completed = sum(1 for task in tasks if task.status == "completed")
    escalated = sum(1 for task in tasks if task.status == "escalated")
    unassigned = sum(1 for task in tasks if not task.underwriter or task.underwriter == "-")
    awaiting_collection = sum(1 for task in tasks if task.status == "pending_collection")
    awaiting_policy = sum(1 for task in tasks if task.status == "pending_policy")
    in_flight = sum(1 for task in tasks if task.status not in {"completed", "cancelled"})
    total = len(tasks)

    return {
        "kpis": {
            "total_fetched": total,
            "completed": completed,
            "completion_rate": round((completed / total) * 100) if total else 0,
            "in_flight": in_flight,
            "escalated": escalated,
            "unassigned": unassigned,
            "awaiting_system_b": sum(
                1 for task in tasks if task.status in {"new", "assigned", "in_progress"}
            ),
            "awaiting_collection": awaiting_collection,
            "awaiting_policy": awaiting_policy,
        },
        "bots": BOT_STATUS,
    }
