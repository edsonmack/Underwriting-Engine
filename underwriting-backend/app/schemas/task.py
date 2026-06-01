from pydantic import BaseModel


class AuditEntry(BaseModel):
    time: str
    actor: str
    action: str


class Task(BaseModel):
    id: int
    risk_note: str
    insured: str
    product: str
    underwriter: str | None
    status: str
    priority: str
    age: str
    due: str
    sla_percent: int
    tacl_no: str | None = None
    vehicle_reg: str | None = None
    cover_type: str | None = None
    cover_start: str | None = None
    cover_end: str | None = None
    company: str | None = None
    proposal_no: str | None = None
    system_id: str | None = None
    system_a_id: str | None = None
    collection_id: str | None = None
    policy_no: str | None = None
    premium: str | None = None
    sum_insured: str | None = None
    audit: list[AuditEntry] = []


class TaskStatusUpdate(BaseModel):
    status: str


class SystemAImportRequest(BaseModel):
    from_date: str
    to_date: str


class SystemAImportResponse(BaseModel):
    fetched: int
    imported: int
