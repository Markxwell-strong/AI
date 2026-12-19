from datetime import datetime, timezone

class EventManager:
    def __init__(self):
        self.events = []
    
    def emit(self, event_type:str, data: dict):
        event = {
            "type": event_type,
            "data": data,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
        
        self.events.append(event)
        return event
    
    def get_events(self, event_type: str = None):
        if event_type:
            return [
                event for event in self.events
                if event["type"] == event_type
            ]
            
        return self.events
    def clear(self):
        self.events.clear()
event_manager = EventManager()