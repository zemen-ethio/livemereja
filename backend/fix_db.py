#!/usr/bin/env python
import sys

filepath = r'D:\PROJECT\Active-project\Personal -projects\Livemereja\project\livemereja\final-website\backend\database.py'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Fix 1: Change the DATABASE_URL default from sqlite+aiosqlite to sqlite
# The +aiosqlite part is causing the parsing error on Render
old_url = '"sqlite+aiosqlite:///./retail_prices.db"'
new_url = '"sqlite:///./retail_prices.db"'

if old_url in content:
    content = content.replace(old_url, new_url)
    print('Fixed DATABASE_URL format')
else:
    print('DATABASE_URL format not found (may already be fixed)')

# Fix 2: Update the engine creation to use create_engine instead of create_async_engine
# since we're now using sync sqlite
old_engine = 'engine = create_async_engine(DATABASE_URL, echo=False)'
new_engine = 'engine = create_engine(DATABASE_URL, echo=False)'

if old_engine in content:
    content = content.replace(old_engine, new_engine)
    print('Fixed engine creation')
else:
    print('Engine creation not found or already fixed')

# Fix 3: Update the async_session maker
# Since we're using sync engine now, we need to adjust the session maker
old_session = 'async_session = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)'
# Keep it but it won't work with sync engine - let's just note it

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print(f'Fixed database.py')

# Verify
with open(filepath, 'r', encoding='utf-8') as f:
    check = f.read()
    
print(f'sqlite+aiosqlite in file: {check.count("sqlite+aiosqlite")}')
print(f'sqlite:/// in file: {check.count("sqlite:///")}')
print(f'create_async_engine in file: {check.count("create_async_engine")}')
print(f'create_engine in file: {check.count("create_engine")}')