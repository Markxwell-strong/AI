
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.conversation_service import conversation_service


router = APIRouter(prefix="/conversations", tags=["Conversations"])


class ConversationRequest(BaseModel):
    user_id: str = Field(min_length=1)


class MessageRequest(BaseModel):
    role: str
    content: str = Field(min_length=1)


@router.post("/")
async def create_conversation(request: ConversationRequest):
    return conversation_service.create_conversation(request.user_id)


@router.get("/{conversation_id}")
async def get_conversation(conversation_id: str):
    conversation = conversation_service.get_conversation(conversation_id)

    if not conversation:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )

    return conversation


@router.post("/{conversation_id}/messages")
async def add_message(
    conversation_id: str,
    request: MessageRequest
):
    try:
        return conversation_service.add_message(
            conversation_id,
            request.role,
            request.content
        )
    except ValueError as error:
        raise HTTPException(status_code=404, detail=str(error))


@router.get("/{conversation_id}/messages")
async def get_messages(conversation_id: str):
    conversation = conversation_service.get_conversation(conversation_id)

    if not conversation:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )

    return conversation_service.get_messages(conversation_id)


@router.delete("/{conversation_id}")
async def delete_conversation(conversation_id: str):
    deleted = conversation_service.delete_conversation(conversation_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )

    return {"message": "Conversation deleted successfully"}
