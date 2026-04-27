from fastapi import APIRouter
from rules import get_rules

router = APIRouter()

@router.get("/rules")
async def rules():
    return {"rules": get_rules()}
