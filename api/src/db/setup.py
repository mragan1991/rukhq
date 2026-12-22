import logging

from sqlalchemy import Engine, create_engine

from src.db.orm.base import Base

# Needed to init the database
from src.settings import settings

logger = logging.getLogger(__name__)

engine = create_engine(settings.db_uri)


def init_db(engine: Engine):
    logger.info("Reflecting ORM onto database...")
    Base.metadata.create_all(engine, checkfirst=True)
    return Base.metadata
