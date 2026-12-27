
from datetime import datetime, timezone


class LongTermMemory:

    def __init__(self):
        self.memories = {}

    def save(
        self,
        user_id: str,
        content: str,
        category: str = "general"
    ):
        if user_id not in self.memories:
            self.memories[user_id] = []

        memory = {
            "content": content,
            "category": category,
            "created_at": datetime.now(timezone.utc).isoformat()
        }

        self.memories[user_id].append(memory)
        return memory

    def search(self, user_id: str, category: str = None):
        user_memories = self.memories.get(user_id, [])

        if category is None:
            return user_memories.copy()

        return [
            memory
            for memory in user_memories
            if memory["category"] == category
        ]

    def clear(self, user_id: str):
        self.memories.pop(user_id, None)


long_term_memory = LongTermMemory()
