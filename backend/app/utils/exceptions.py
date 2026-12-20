class AIException(Exception):
    
    def __init__(
        self,
        message: str,
        status_code: int = 500
    ):
        self.message = message
        self.status_code = status_code
        super().__init__(message)
        
class ProviderException(AIException):
    def __init__(self, message: str):
        super().__init__(message, 503)
        
class AgentException(AIException):
    def __init__(self, message: str):
        super().__init__(message, 400)
        
class TaskException(AIException):
    def __init__(self, message: str):
        super().__init__(message, 400)
        
class MemoryException(AIException):
    def __init__(self, message: str):
        super().__init__(message, 500)