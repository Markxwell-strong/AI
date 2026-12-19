from app.memory.short_term import short_term_memory
from app.memory.long_term import long_term_memory
from app.memory.vector_memory import vector_memory

class MemoryManager:
    
    def add_conversation_message(
        self,
        session_id: str,
        role: str,
        content: str
    ):
        return short_term_memory.add_message(
            session_id,
            role,
            content
        )
    def get_conversation(self, session_id: str):
        return short_term_memory.get_messages(session_id)
    def save_memory(
        self,
        user_id: str,
        content: str,
        category: str = "general"
    ):
        memory = long_term_memory.save(
            user_id,
            content,
            category
        )
        vector_memory.add(
            content,
            {
                "user_id": user_id,
                "category": category
            }
        )
        return memory
    def search_memory(
        self,
        user_id: str,
        query: str,
        limit: int = 5
    ):
        results = vector_memory.search(query, limit)
        
        return[
            result for result in results
            if result["metadata"].get("user_id") == user_id
        ]
    def clear_conversation(self, session_id: str):
        short_term_memory.clear_session(session_id)
    def clear_user_memory(self, user_id:str):
        long_term_memory.clear(user_id)
memory_manager = MemoryManager()