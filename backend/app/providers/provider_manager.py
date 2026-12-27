
from app.providers.openai_provider import OpenRouterProvider
from app.providers.gemini_provider import GeminiProvider


class ProviderManager:

    def __init__(self):
        self.providers = {
            "openrouter": OpenRouterProvider(),
            "gemini": GeminiProvider()
        }

    def get_provider(self, provider_name: str):
        provider = self.providers.get(provider_name.lower())

        if not provider:
            raise ValueError(
                f"Provider '{provider_name}' is not supported"
            )

        return provider

    async def get_available_providers(self):
        available = {}

        for name, provider in self.providers.items():
            try:
                available[name] = await provider.is_available()
            except Exception:
                available[name] = False

        return available

    async def get_all_models(self):
        models = {}

        for name, provider in self.providers.items():
            try:
                models[name] = await provider.list_models()
            except Exception:
                models[name] = []

        return models


provider_manager = ProviderManager()
