from datetime import datetime

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.bots.system_a import SystemARiskNote
from app.models.audit import AuditLog
from app.models.task import UnderwritingTask


def import_system_a_records(db: Session, records: list[SystemARiskNote]) -> int:
    imported = 0
    for record in records:
        existing = db.scalar(
            select(UnderwritingTask).where(
                UnderwritingTask.risk_note == record.risk_note
            )
        )
        if existing:
            continue

        task = UnderwritingTask(
            risk_note=record.risk_note,
            insured=record.insured,
            product=record.product,
            underwriter=None,
            status="new",
            priority="normal",
            age="0 hrs",
            due="Due in 8 hrs",
            sla_percent=0,
            vehicle_reg=record.vehicle_reg,
            cover_type=record.cover_type,
            cover_start=record.cover_start,
            cover_end=record.cover_end,
            company=record.company,
            system_id=record.system_id,
            system_a_id=record.system_a_id,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow(),
        )
        db.add(task)
        db.flush()
        db.add(
            AuditLog(
                task_id=task.id,
                actor="Bot 1",
                action="created",
                detail="Fetched from System A",
                created_at=datetime.utcnow(),
            )
        )
        imported += 1

    db.commit()
    return imported
