
import uuid

from app.memory.memory_manager import memory_manager


class ConversationService:

    def __init__(self):
        self.conversations = {}

    def create_conversation(self, user_id: str):
        conversation_id = str(uuid.uuid4())

        self.conversations[conversation_id] = {
            "id": conversation_id,
            "user_id": user_id,
            "messages": []
        }

        return self.conversations[conversation_id]

    def get_conversation(self, conversation_id: str):
        return self.conversations.get(conversation_id)

    def add_message(
        self,
        conversation_id: str,
        role: str,
        content: str
    ):
        conversation = self.get_conversation(conversation_id)

        if not conversation:
            raise ValueError("Conversation not found")

        message = memory_manager.add_conversation_message(
            conversation_id,
            role,
            content
        )

        conversation["messages"].append(message)
        return message

    def get_messages(self, conversation_id: str):
        return memory_manager.get_conversation(conversation_id)

    def delete_conversation(self, conversation_id: str):
        conversation = self.conversations.pop(conversation_id, None)

        if conversation:
            memory_manager.clear_conversation(conversation_id)

        return conversation is not None


conversation_service = ConversationService()
