import os
from sqlalchemy import create_engine, MetaData
from sqlalchemy.orm import DeclarativeBase

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "sqlite:///./retail_prices.db"
)

engine = create_engine(DATABASE_URL, echo=False)

metadata = MetaData()

class Base(DeclarativeBase):
    metadata = metadata


def get_session():
    from sqlalchemy.orm import sessionmaker
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    return SessionLocal()