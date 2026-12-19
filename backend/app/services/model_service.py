from app.providers.provider_manager import provider_manager

class ModelService:
    async def get_providers(self):
        return await provider_manager.get_available_providers()
    async def get_models(self):
        return await provider_manager.get_all_models()
    def get_provider(self, provider_name:str):
        return provider_manager.get_provider(provider_name)
model_service = ModelService()