from pydantic import BaseModel, Field
from typing import Literal

class ConversationCreate(BaseModel):
    user_id: str = Field(min_length=1)
    
class MessageCreate(BaseModel):
    role: Literal["user","assistant","system"]
    content: str = Field(min_length=1)
    
class MessageResponse(BaseModel):
    role: str
    content: str
    timestamp: str
    
class ConversationResponse(BaseModel):
    id: str
    user_id: str
    message: list[MessageResponse] = []