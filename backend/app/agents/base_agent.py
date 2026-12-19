from app.providers.provider_manager import provider_manager

class BaseAgent:
    
    def __init__(
        self,
        name: str,
        role: str,
        instructions: str,
        provider: str,
        model: str
    ):
        
        self.name = name
        self.role = role
        self.instructions = instructions
        self.provider_name = provider
        self.model = model
        
    async def think(self, prompt: str) -> str:
        provider = provider_manager.get_provider(
            self.provider_name
        )
        
        return await provider.generate(
            prompt = prompt,
            model=self.model,
            system_prompt = self.instructions
        )
    
    def get_info(self):
        return {
            "name": self.name,
            "role": self.role,
            "provider": self.provider_name,
            "model": self.model
        }