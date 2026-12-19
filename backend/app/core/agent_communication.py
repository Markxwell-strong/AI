class AgentCommunication:
    def __init__(self):
        self.messages=[]
    
    def send_message(
        self,
        sender: str,
        receiver: str,
        content: str
    ):
        message = {
            "sender": sender,
            "receiver": receiver,
            "content": content
        }
        self.send_messages.append(message)
        return message
    
    def get_messages(self, agent_name: str):
        return [
            message
            for message in self.messages
            if message["receiver"] == agent_name
        ]
        
    def get_conversation(self):
        return self.messages
    
    def clear(self):
        self.messages.clear()
        
agent_communication = AgentCommunication()