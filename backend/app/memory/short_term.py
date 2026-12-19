from datetime import datetime, timezone

class ShortTermMemory:
    
    def __init__(self, max_messages: int = 50):
        self.max_messages = max_messages
        self.sessions = {}
    
    def add_message(
        self,
        session_id: str,
        role: str,
        content: str
    ):
        if session_id not in self.sessions:
            self.sessions[session_id]=[]
        
        message = {
            "role":role,
            "content": content,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
        
        self.sessions[session_id].append(message)
        
        self.sessions[session_id] = (
            self.sessions[session_id][-self.max_messages:]
        )
        return message
    
    def get_messages(self, session_id: str):
        return self.sessions.get(session_id, [])
    def clear_session(self, session_id: str):
        self.sessions.pop(session_id, None)
short_term_memory = ShortTermMemory()