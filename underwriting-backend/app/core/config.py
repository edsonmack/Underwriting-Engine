from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Underwriters Automation API"
    app_env: str = "local"
    database_url: str = "sqlite:///./underwriting.db"
    frontend_origin: str = "http://127.0.0.1:5173"
    system_a_url: str = "https://apps.smartpolicyplatform.com/insurer/"
    system_a_user_id: str = ""
    system_a_password: str = ""
    system_a_headless: bool = True
    system_a_browser_channel: str = "chrome"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
