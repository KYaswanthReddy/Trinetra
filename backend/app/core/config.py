"""Application configuration settings for Trinetra backend."""

import os
from dataclasses import dataclass, field


@dataclass(frozen=True)
class Settings:
    """Runtime settings loaded from environment variables."""

    app_name: str = "Trinetra Vision API"
    version: str = "0.1.0"
    env: str = field(default_factory=lambda: os.getenv("TRINETRA_ENV", "development"))
    host: str = field(default_factory=lambda: os.getenv("TRINETRA_HOST", "0.0.0.0"))
    port: int = field(default_factory=lambda: int(os.getenv("TRINETRA_PORT", "8000")))
    database_url: str = field(
        default_factory=lambda: os.getenv(
            "TRINETRA_DATABASE_URL", "sqlite:///../database/trinetra_dev.db"
        )
    )
    allowed_origins: list[str] = field(
        default_factory=lambda: os.getenv(
            "TRINETRA_ALLOWED_ORIGINS",
            "http://localhost:5173,http://localhost:8081",
        ).split(",")
    )


settings = Settings()
