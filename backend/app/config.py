from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    APP_NAME: str = "AI"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool=True

    DATABASE_URL: str = ""

    OPENROUTER_API_KEY: str = ""
    GEMINI_API_KEY: str = ""

    OPENROUTER_BASE_URL: str = "https://openrouter.ai/api/v1"

    SECRET_KEY: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )
    
settings = Settings()