from pydantic import Field, computed_field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    POSTGRES_USER: str = Field(
        "", validation_alias="POSTGRES_USER", description="PostgreSQL Username"
    )
    POSTGRES_PASSWORD: str = Field(
        "", validation_alias="POSTGRES_PASSWORD", description="PostgreSQL Password"
    )
    POSTGRES_HOST: str = Field(
        "",
        validation_alias="POSTGRES_HOST",
        description="PostgreSQL Hostname",
    )
    POSTGRES_PORT: int = Field(
        5432,
        validation_alias="POSTGRES_PORT",
        description="PostgreSQL Port",
    )
    POSTGRES_DB: str = Field(
        "",
        validation_alias="POSTGRES_DB",
        description="PostgreSQL Database Name",
    )

    @computed_field
    def db_uri(self) -> str:
        return f"postgresql+psycopg2://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}@{self.POSTGRES_HOST}:{self.POSTGRES_PORT}/{self.POSTGRES_DB}"


settings = Settings()
