from pydantic import BaseModel, Field
from typing import Literal

class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: str = Field(min_length=1)
    provider: str
    model: str
    agents: list[str] = Field(min_length=1)
    
class TaskResponse(BaseModel):
    id: str
    title: str
    description: str
    status: Literal[
        "pending",
        "assigned",
        "in_progress",
        "completed",
        "failed"
    ]
    assigned_agent: str | None = None
    created_at: str