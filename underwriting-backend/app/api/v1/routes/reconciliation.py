from fastapi import APIRouter

from app.services.seed_data import RECONCILIATION

router = APIRouter()


@router.get("")
def get_reconciliation() -> dict:
    return RECONCILIATION
