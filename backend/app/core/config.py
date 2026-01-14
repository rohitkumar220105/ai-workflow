from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # API
    cors_origins: str = "*"

    # Database
    database_url: str = "sqlite:///./app.db"

    # LLM / providers
    openai_api_key: str | None = None


settings = Settings()
