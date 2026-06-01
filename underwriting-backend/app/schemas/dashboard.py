from pydantic import BaseModel


class KpiData(BaseModel):
    total_fetched: int
    completed: int
    completion_rate: int
    in_flight: int
    escalated: int
    unassigned: int
    awaiting_system_b: int
    awaiting_collection: int
    awaiting_policy: int


class BotStatus(BaseModel):
    id: int
    name: str
    last_run: str
    status: str
    detail: str


class DashboardResponse(BaseModel):
    kpis: KpiData
    bots: list[BotStatus]
