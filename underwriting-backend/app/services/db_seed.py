from datetime import datetime

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.audit import AuditLog
from app.models.task import UnderwritingTask
from app.models.user import User
from app.services.seed_data import TASKS


USERS = [
    {
        "name": "James Mwangi",
        "email": "james.mwangi@company.com",
        "role": "manager",
        "branch": "Dar es Salaam",
    },
    {
        "name": "John Mwangi",
        "email": "john.mwangi@company.com",
        "role": "underwriter",
        "branch": "Dar es Salaam",
    },
    {
        "name": "Sara Kimaro",
        "email": "sara.kimaro@company.com",
        "role": "underwriter",
        "branch": "Dar es Salaam",
    },
]


def seed_database(db: Session) -> None:
    seed_users(db)
    seed_tasks(db)


def seed_users(db: Session) -> None:
    for user in USERS:
        exists = db.scalar(select(User).where(User.email == user["email"]))
        if exists:
            continue
        db.add(User(**user, is_active=True, created_at=datetime.utcnow()))
    db.commit()


def seed_tasks(db: Session) -> None:
    for item in TASKS:
        exists = db.scalar(
            select(UnderwritingTask).where(
                UnderwritingTask.risk_note == item["risk_note"]
            )
        )
        if exists:
            continue

        task = UnderwritingTask(
            risk_note=item["risk_note"],
            insured=item["insured"],
            product=item["product"],
            underwriter=item.get("underwriter"),
            status=item["status"],
            priority=item["priority"],
            age=item["age"],
            due=item["due"],
            sla_percent=item["sla_percent"],
            vehicle_reg=item.get("vehicle_reg"),
            tacl_no=item.get("tacl_no"),
            cover_type=item.get("cover_type"),
            cover_start=item.get("cover_start"),
            cover_end=item.get("cover_end"),
            company=item.get("company"),
            proposal_no=item.get("proposal_no"),
            system_id=item.get("system_id"),
            system_a_id=item.get("system_a_id"),
            collection_id=item.get("collection_id"),
            policy_no=item.get("policy_no"),
            premium=item.get("premium"),
            sum_insured=item.get("sum_insured"),
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow(),
        )
        db.add(task)
        db.flush()

        for entry in item.get("audit", []):
            db.add(
                AuditLog(
                    task_id=task.id,
                    actor=entry["actor"],
                    action="seeded",
                    detail=entry["action"],
                    created_at=datetime.utcnow(),
                )
            )
    db.commit()
