from pydantic import BaseModel

class ProviderStatus(BaseModel):
    name: str
    available: bool
    
class ModelInfo(BaseModel):
    id: str
    name: str
    provider: str
    
class ProviderResponse(BaseModel):
    provider: list[ProviderStatus]
    models: dict[str, list[dict]]