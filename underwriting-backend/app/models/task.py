from datetime import datetime

from sqlalchemy import DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.session import Base


class UnderwritingTask(Base):
    __tablename__ = "underwriting_tasks"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    risk_note: Mapped[str] = mapped_column(String(40), unique=True, index=True)
    insured: Mapped[str] = mapped_column(String(200), index=True)
    product: Mapped[str] = mapped_column(String(80), index=True)
    underwriter: Mapped[str | None] = mapped_column(String(120), nullable=True)
    status: Mapped[str] = mapped_column(String(60), index=True)
    priority: Mapped[str] = mapped_column(String(40), default="normal")
    age: Mapped[str] = mapped_column(String(40), default="")
    due: Mapped[str] = mapped_column(String(80), default="")
    sla_percent: Mapped[int] = mapped_column(Integer, default=0)
    vehicle_reg: Mapped[str | None] = mapped_column(String(80), nullable=True)
    tacl_no: Mapped[str | None] = mapped_column(String(80), nullable=True)
    cover_type: Mapped[str | None] = mapped_column(String(120), nullable=True)
    cover_start: Mapped[str | None] = mapped_column(String(80), nullable=True)
    cover_end: Mapped[str | None] = mapped_column(String(80), nullable=True)
    company: Mapped[str | None] = mapped_column(String(180), nullable=True)
    proposal_no: Mapped[str | None] = mapped_column(String(80), nullable=True)
    system_id: Mapped[str | None] = mapped_column(String(80), nullable=True)
    system_a_id: Mapped[str | None] = mapped_column(String(120), nullable=True)
    collection_id: Mapped[str | None] = mapped_column(String(80), nullable=True)
    policy_no: Mapped[str | None] = mapped_column(String(120), nullable=True)
    premium: Mapped[str | None] = mapped_column(String(80), nullable=True)
    sum_insured: Mapped[str | None] = mapped_column(String(80), nullable=True)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )
