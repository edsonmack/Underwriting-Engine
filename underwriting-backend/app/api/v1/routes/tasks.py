from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.audit import AuditLog
from app.models.task import UnderwritingTask
from app.bots.system_a import SystemAScraper
from app.schemas.task import SystemAImportRequest, SystemAImportResponse, Task, TaskStatusUpdate
from app.services.task_import import import_system_a_records

router = APIRouter()


@router.get("", response_model=list[Task])
def list_tasks(
    status: str | None = None,
    product: str | None = None,
    db: Session = Depends(get_db),
) -> list[dict]:
    statement = select(UnderwritingTask).order_by(UnderwritingTask.id)
    if status:
        statement = statement.where(UnderwritingTask.status == status)
    if product:
        statement = statement.where(UnderwritingTask.product == product)
    return [serialize_task(task, db) for task in db.scalars(statement)]


@router.post("/system-a/import", response_model=SystemAImportResponse)
def import_system_a_tasks(
    payload: SystemAImportRequest,
    db: Session = Depends(get_db),
) -> dict:
    records = SystemAScraper().fetch_risk_notes(
        from_date=payload.from_date,
        to_date=payload.to_date,
    )
    imported = import_system_a_records(db, records)
    return {"fetched": len(records), "imported": imported}


@router.get("/{task_id}", response_model=Task)
def get_task(task_id: int, db: Session = Depends(get_db)) -> dict:
    task = db.get(UnderwritingTask, task_id)
    if task:
        return serialize_task(task, db)
    raise HTTPException(status_code=404, detail="Task not found")


@router.patch("/{task_id}/status", response_model=Task)
def update_task_status(
    task_id: int,
    payload: TaskStatusUpdate,
    db: Session = Depends(get_db),
) -> dict:
    task = db.get(UnderwritingTask, task_id)
    if task:
        task.status = payload.status
        db.add(
            AuditLog(
                task_id=task.id,
                actor="API",
                action="status_changed",
                detail=f"Status changed to {payload.status}",
            )
        )
        db.commit()
        db.refresh(task)
        return serialize_task(task, db)
    raise HTTPException(status_code=404, detail="Task not found")


def serialize_task(task: UnderwritingTask, db: Session) -> dict:
    audit = db.scalars(
        select(AuditLog)
        .where(AuditLog.task_id == task.id)
        .order_by(AuditLog.created_at)
    )
    return {
        "id": task.id,
        "risk_note": task.risk_note,
        "insured": task.insured,
        "product": task.product,
        "underwriter": task.underwriter,
        "status": task.status,
        "priority": task.priority,
        "age": task.age,
        "due": task.due,
        "sla_percent": task.sla_percent,
        "tacl_no": task.tacl_no,
        "vehicle_reg": task.vehicle_reg,
        "cover_type": task.cover_type,
        "cover_start": task.cover_start,
        "cover_end": task.cover_end,
        "company": task.company,
        "proposal_no": task.proposal_no,
        "system_id": task.system_id,
        "system_a_id": task.system_a_id,
        "collection_id": task.collection_id,
        "policy_no": task.policy_no,
        "premium": task.premium,
        "sum_insured": task.sum_insured,
        "audit": [
            {
                "time": entry.created_at.strftime("%H:%M"),
                "actor": entry.actor,
                "action": entry.detail,
            }
            for entry in audit
        ],
    }
