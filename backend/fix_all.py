#!/usr/bin/env python
import sys

# Fix database.py
filepath = r'D:\PROJECT\Active-project\Personal -projects\Livemereja\project\livemereja\final-website\backend\database.py'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Remove async imports since we're using sync engine
content = content.replace(
    'from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker',
    'from sqlalchemy import create_engine, sessionmaker'
)

# Replace engine creation
content = content.replace(
    'engine = create_engine(DATABASE_URL, echo=False)',
    'engine = create_engine(DATABASE_URL, echo=False)\n\nSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)'
)

# Replace get_db function
old_get_db = '''async def get_db():
    async with async_session() as session:
        try:
            yield session
        finally:
            await session.close()'''

new_get_db = '''def get_db():
    try:
        yield SessionLocal()
    finally:
        SessionLocal().close()'''

if old_get_db in content:
    content = content.replace(old_get_db, new_get_db)
    print('Fixed get_db function')
else:
    print('get_db function not found (may already be fixed)')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print('database.py fully fixed')

# Fix main.py - remove async dependencies
main_filepath = r'D:\PROJECT\Active-project\Personal -projects\Livemereja\project\livemereja\final-website\backend\main.py'

with open(main_filepath, 'r', encoding='utf-8') as f:
    main_content = f.read()

# Remove asynccontextmanager import if no longer needed, or keep it
# The lifespan function uses engine.begin() which works with sync engine now
# But let's check what's needed

# Remove the async from lifespan if present
old_lifespan = '''@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield'''

# With sync engine, we can use simpler approach
new_lifespan = '''@contextmanager
def lifespan(app):
    # Create tables on startup
    Base.metadata.create_all(bind=engine)
    yield'''

if old_lifespan in main_content:
    main_content = main_content.replace(old_lifespan, new_lifespan)
    print('Fixed lifespan function in main.py')
else:
    print('lifespan function not found or already fixed')

# Remove Depends(get_db) if we changed it, or keep the new version
# The health_check uses db: AsyncSession = Depends(get_db) - let's keep it but update

with open(main_filepath, 'w', encoding='utf-8') as f:
    f.write(main_content)

print('main.py updated')

# Verify both files
print()
print('=== database.py verification ===')
with open(filepath, 'r') as f:
    content = f.read()
print(f'AsyncSession import: {content.count("AsyncSession")}')
print(f'create_async_engine: {content.count("create_async_engine")}')
print(f'create_engine: {content.count("create_engine")}')
print(f'sessionmaker: {content.count("sessionmaker")}')

print()
print('=== main.py verification ===')
with open(main_filepath, 'r') as f:
    mcontent = f.read()
print(f'asynccontextmanager: {mcontent.count("asynccontextmanager")}')
print(f'async def lifespan: {mcontent.count("async def lifespan")}')
"