import httpx

from app.config import settings
from app.providers.base_provider import BaseProvider

class GeminiProvider(BaseProvider):
    
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.base_url = "https://generativelanguage.googleapis.com/v1beta"
        
        async def generate(
            self,
            prompt: str,
            model: str,
            system_prompt: str = "",
            temperature: float = 0.7,
            max_tokens: int = 2000
        ) -> str:
            
            if not self.api_key:
                raise ValueError("Gemini API key is missing")
            
            payload = {
                "contents": [
                    {
                        "parts": [{"text": prompt}]
                    }
                ],
                "generationConfig": {
                    "temperature": temperature,
                    "maxOutputToken": max_tokens
                }
            }
            
            if system_prompt:
                payload["systemInstruction"] = {
                    "parts":[{"text": system_prompt}]
                }
            
            url = (
                f"{self.base_url}/models/{model}:generateContent"
                f"?key={self.api_key}"
            )
            
            async with httpx.AsyncClient(timeout=120) as client:
                response = await client.post(url, json=payload)
                response.raise_for_status()
                data = response.json()
                
            return data["candidate"][0]["parts"][0]["text"]
        
        async def list_models(self) -> list:
            if not self.api_key:
                return[]
            
            async with httpx.AsyncClient(timeout=30) as client:
                response = await client.get(
                    f"{self.base_url}/models",
                    params={"key": self.api_key}
                )
                
                response.raise_for_status()
                return response.json().get("models",[])
            
        async def is_available(self) -> bool:
            if not self.api_key:
                return False
            try:
                async with httpx.AsyncClient(timeout=15) as client:
                    response = await client.get(
                        f"{self.base_url}/models",
                        params={"key":self.api_key}
                    )
                    return response.status_code == 200
            except httpx.HTTPError:
                return False