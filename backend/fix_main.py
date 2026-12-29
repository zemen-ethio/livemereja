#!/usr/bin/env python
import sys

# Fix main.py
filepath = r'D:\PROJECT\Active-project\Personal -projects\Livemereja\project\livemereja\final-website\backend\main.py'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace asynccontextmanager with regular contextmanager
content = content.replace('@asynccontextmanager\n', '@contextmanager\n')
content = content.replace('async def lifespan', 'def lifespan')

# Replace the lifespan body
oldBody = '@contextmanager\n    async with engine.begin() as conn:\n        await conn.run_sync(Base.metadata.create_all)\n    yield'
newBody = '@contextmanager\n    Base.metadata.create_all(bind=engine)\n    yield'

if oldBody in content:
    content = content.replace(oldBody, newBody)
    print('Fixed lifespan body')
else:
    print('Lifespan body pattern not found')

# Remove AsyncSession import
content = content.replace('from sqlalchemy.ext.asyncio import AsyncSession\\n', '')

# Remove AsyncSession from health_check parameter sig
# Change 'db: AsyncSession = Depends(get_db)' to just 'db = Depends(get_db)' or remove
# Actually, let's just remove the type annotation entirely
content = content.replace('db: AsyncSession = Depends(get_db)\\n', 'db = Depends(get_db)\\n')

# Make health_check sync
content = content.replace('async def health_check', 'def health_check')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print('main.py fixed')

# Verify
with open(filepath, 'r', encoding='utf-8') as f:
    check = f.read()
    
print(f'asynccontextmanager: {check.count(\"asynccontextmanager\")}')
print(f'async def lifespan: {check.count(\"async def lifespan\")}')
print(f'AsyncSession import: {check.count(\"AsyncSession\")}')
print(f'health_check async: {check.count(\"async def health_check\")}')
"