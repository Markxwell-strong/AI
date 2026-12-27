
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.agent_service import AgentService


router = APIRouter(prefix="/agents", tags=["Agents"])


class AgentRequest(BaseModel):
    provider: str
    model: str
    prompt: str = Field(min_length=1)


@router.get("/")
async def list_agents():
    try:
        service = AgentService("openrouter", "openai/gpt-4o-mini")
        return service.list_agents()
    except (ValueError, RuntimeError) as error:
        raise HTTPException(status_code=400, detail=str(error))


@router.post("/{agent_name}/run")
async def run_agent(agent_name: str, request: AgentRequest):
    try:
        service = AgentService(
            request.provider,
            request.model
        )

        return await service.run_agent(
            agent_name,
            request.prompt
        )

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))
