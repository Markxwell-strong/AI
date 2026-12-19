from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.conversation_service import conversation_sevice

router = APIRouter(prefix="/conversations", tags=["Conversations"])

class ConversationRequest(BaseModel):
    user_id: str
class MessageRequest(BaseModel):
    role: str
    content: str

@router.post("/")
async def create_conversation(request: ConversationRequest):
    return conversation_sevice.create_conversation(request.user_id)

@router.post("/")
async def create_conversation(request: ConversationRequest):
    return conversation_sevice.create_conversation(request.user_id)

@router.get("/{conversation_id}")
async def get_conversation(conversation_id: str):
    conversation = conversation_sevice.get_conversation(conversation_id)
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return conversation

@router.get("/{conversation_id}/messages")
async def get_messages(conversation_id:str):
    conversation = conversation_sevice.get_conversation(conversation_id)
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return conversation_sevice.get_messages(conversation_id)

@router.delete("/{conversation_id}")
async def delete_conversation(conversation_id: str):
    deleted = conversation_sevice.delete_conversation(conversation_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return {"message": "Conversation deleted successfully"}