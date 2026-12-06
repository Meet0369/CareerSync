from sqlalchemy import create_engine, event
from sqlalchemy.orm import sessionmaker, declarative_base
from app.config import get_settings

settings = get_settings()

database_url = settings.DATABASE_URL
if database_url.startswith("postgres://"):
    database_url = database_url.replace("postgres://", "postgresql://", 1)

if database_url.startswith("sqlite"):
    # Local fallback (e.g. sqlite:///./careersync.db) when no Postgres server is available.
    # FastAPI serves requests from a thread pool, so the connection must be shareable across threads.
    engine = create_engine(database_url, connect_args={"check_same_thread": False, "timeout": 30})

    @event.listens_for(engine, "connect")
    def _sqlite_pragmas(dbapi_connection, _record):
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA journal_mode=WAL")  # readers don't block the writer
        cursor.execute("PRAGMA foreign_keys=ON")
        cursor.close()
else:
    # Keep a warm pool: a page load fires several requests at once, and opening a fresh Postgres
    # connection per request (the default pool closes overflow connections) fails under bursts on Windows
    # ("could not fork new process for connection"). pre_ping replaces connections the server dropped.
    engine = create_engine(
        database_url,
        pool_pre_ping=True,
        pool_size=15,
        max_overflow=5,
        pool_recycle=1800,
    )
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    """FastAPI dependency that yields a database session."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
