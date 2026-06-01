from fastapi import APIRouter

from app.services.seed_data import SETTINGS

router = APIRouter()


@router.get("")
def get_settings() -> dict:
    return SETTINGS
