from fastapi import APIRouter
from app.services.model_service import model_service

router = APIRouter(prefix="/models", tags=["Models"])

@router.get("/providers")
async def get_providers():
    return await model_service.get_provider()

@router.get("/")
async def get_models():
    return await model_service.get_models()