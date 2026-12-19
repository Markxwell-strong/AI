from pydantic import BaseModel, Field

class AgentBase(BaseModel):
    name: str
    role: str
    
class AgentResponse(AgentBase):
    provider: str
    model: str
    
class AgentExcutionRequest(BaseModel):
    provider: str
    model: str
    prompt: str = Field(min_length=1)
    
class AgentExecutionResponse(BaseModel):
    agent: AgentResponse
    prompt: str
    response: str