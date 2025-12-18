from typing import List, Union
import os
from pydantic import AnyHttpUrl, PostgresDsn, computed_field
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "REELRUSH AI"
    API_V1_STR: str = "/api/v1"
    
    # CORS
    BACKEND_CORS_ORIGINS: List[AnyHttpUrl] = ["http://localhost:3000", "http://localhost:8000"]

    # Database
    POSTGRES_SERVER: str = "localhost"
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: str = "password"
    POSTGRES_DB: str = "reelrush"
    POSTGRES_PORT: int = 5432
    @computed_field
    @property
    def SQLALCHEMY_DATABASE_URI(self) -> str:
        # 1. Check for explicit DATABASE_URL (Cloud/Docker)
        env_url = os.getenv("DATABASE_URL")
        if env_url:
            return env_url
            
        # 2. Fallback to SQLite for local "No Ops" development
        # This ensures "create reel" works immediately without needing to spin up Postgres manually
        return "sqlite+aiosqlite:///./reelrush.db"

    model_config = SettingsConfigDict(env_file=".env", case_sensitive=True, extra="ignore")

settings = Settings()
