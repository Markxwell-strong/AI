from fastapi import APIRouter
from app.services.model_service import model_service

router = APIRouter(prefix="/health", tags=["Health"])

@router.get("/")
async def health_check():
    providers = await model_service.get_providers()
    
    return {
        "status": "healthy",
        "application": "AI",
        "providers": providers
    }