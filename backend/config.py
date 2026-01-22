from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path

class Settings(BaseSettings):
    DB_SERVER: str = "neoteric01.database.windows.net"
    DB_NAME: str = "nandandev"
    DB_USER: str = "neotericadmin"
    DB_PASSWORD: str = "Neoteric1211"
    DB_DRIVER: str = "ODBC Driver 17 for SQL Server"


settings = Settings()