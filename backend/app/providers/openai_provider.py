import httpx

from app.config import settings
from app.providers.base_provider import BaseProvider

class OpenRouterProvider(BaseProvider):
    
    def __init__(self):
        self.api_key = settings.OPENROUTER_API_KEY
        self.base_url = settings.OPENROUTER_BASE_URL
        
    async def generate(
        self,
        prompt: str,
        model: str,
        system_prompt: str = "",
        temperature: float = 0.7,
        max_tokens: int = 2000
    ) -> str:
        
        if not self.api_key:
            raise ValueError("OpenRouter API key is missing")
        
        message = []
        
        if system_prompt:
            message.append({
                "role": "system",
                "content": system_prompt
            })
            
        message.append({
            "role": "user",
            "content": prompt
        })
        
        headers = {
            "Authorization": f"Bear {self.api_key}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens
        }
        
        async with httpx.AsyncClient(timeout = 120) as client:
            response = await client.post(
                f"{self.base_url}/chat/completion",
                headers=headers,
                json=payload
            )
            
            response.raise_for_status()
            data = response.json()
        return data["choice"[0]["message"]["content"]]
    
    async def list_models(self) -> list:
        async with httpx.AsyncClient(timeout=30) as client:
            response = await client.get(
                f"{self.base_url}/models",
                headers={
                    "Authorization": f"Bearer {self.api_key}"
                }
            )
            
            response.raise_for_status()
            return response.json()["data"]
        
    async def is_available(self) -> bool:
        if not self.api_key:
            return False
        
        try:
            async with httpx.AsyncClient(timeout=15) as client:
                response = await client.get(
                    f"{self.base_url}/models",
                    headers={
                        "Authorization": f"Bearer {self.api_key}"
                    }
                )
                
                return response.status_code == 200
        except httpx.HTTPError:
            return False