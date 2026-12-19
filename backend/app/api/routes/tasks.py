from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from app.services.task_service import TaskService

router = APIRouter(prefix="/tasks", tags=["Tasks"])

class TaskRequest(BaseModel):
    title: str
    description: str
    provider: str
    model:str
    agents: list[str] = Field(min_length=1)
    
@router.post("/execute")
async def excute_task(request: TaskRequest):
    try:
        service = TaskService(
            request.provider,
            request.model
        )
        return await service.execute(
            title=request.title,
            description=request.description,
            agent_name=request.agents
        )
    except ValueError as error:
        raise HTTPException(status_code=400,detail=str(error))