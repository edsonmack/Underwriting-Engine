from fastapi import APIRouter

from app.services.seed_data import REPORTS

router = APIRouter()


@router.get("")
def get_reports() -> dict:
    return REPORTS


@router.get("/{report_name}")
def get_report(report_name: str) -> dict:
    return REPORTS.get(report_name, {})
