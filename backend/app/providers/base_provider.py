from abc import ABC, abstractmethod

class BaseProvider(ABC):
    @abstractmethod
    async def generate(
        self,
        prompt: str,
        model: str,
        system_prompt: str = "",
        temperature: float = 0.7,
        max_token: int = 2000
    ) -> str:
        pass
    
    @abstractmethod
    async def list_models(self) -> list:
        pass
    
    @abstractmethod
    async def is_available(self) -> bool:
        pass