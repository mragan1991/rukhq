from contextlib import asynccontextmanager

from fastapi import FastAPI

from src.db.setup import engine, init_db


@asynccontextmanager
async def lifespan(app: FastAPI):
    metadata = init_db(engine)

    yield

    metadata.clear()


app = FastAPI(root_path="/api/v1", lifespan=lifespan)


@app.get("/")
def get_root():
    return {"message": "Success"}


@app.get("/healthz")
def get_healthcheck():
    return {"status": "Success", "message": "Healthy"}
