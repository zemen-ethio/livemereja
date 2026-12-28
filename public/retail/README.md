# UAE Retail Price Comparison Platform

A real-time price comparison web application that aggregates and displays product prices across supermarkets and hypermarkets in the UAE. Search for any product and instantly compare prices across multiple stores to find the best deal.

## Features

- **Product Search** — Search by product name with fuzzy matching
- **Price Comparison Table** — Excel-style grid showing prices across stores
- **Cheapest Highlight** — Lowest price automatically highlighted in green
- **Discount Display** — Original prices shown with strikethrough and savings percentage
- **Filters** — Filter by Emirate and Store, sort by price
- **Responsive Design** — Works on desktop, tablet, and mobile
- **Mock Data Fallback** — Frontend works standalone with built-in mock data

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, TypeScript, Tailwind CSS |
| Backend | Python FastAPI, SQLAlchemy (async), Pydantic |
| Database | PostgreSQL 16 |
| Caching | Redis (optional, future) |

## Quick Start

### Option 1: Docker (Recommended)

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Database: localhost:5432

### Option 2: Manual Setup

#### Prerequisites
- Python 3.12+
- Node.js 20+
- PostgreSQL 16+

#### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Set database URL (default: postgresql+asyncpg://postgres:postgres@localhost:5432/retail_prices)
set DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/retail_prices

# Seed database with sample data
python seed_data.py

# Start server
uvicorn main:app --reload
```

#### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/search?q=avocado` | Search products by name |
| GET | `/api/stores` | List all stores |
| GET | `/api/categories` | List categories with product counts |
| GET | `/api/health` | Health check |

## Sample Data

The database is seeded with:
- **6 stores**: Carrefour, Lulu, Union Coop, Spinneys, Nesto, Al Meera
- **19 store locations** across Dubai, Abu Dhabi, Sharjah, Ajman, RAK
- **34 products** across 6 categories
- **200+ price entries** with realistic AED pricing

### Product Categories
- Fresh Produce (avocados, bananas, apples, tomatoes, etc.)
- Dairy & Eggs (milk, eggs, cheese, butter, yogurt)
- Beverages (water, juice, soft drinks, laban)
- Bakery (bread, croissants, pita)
- Meat & Seafood (chicken, lamb, salmon, prawns)
- Household (detergent, tissue, garbage bags)

## Project Structure

```
retail/
├── backend/
│   ├── main.py              # FastAPI app entry point
│   ├── database.py          # SQLAlchemy async setup
│   ├── models.py            # Database models
│   ├── schemas.py           # Pydantic response schemas
│   ├── seed_data.py         # Sample data seeder
│   ├── requirements.txt
│   ├── Dockerfile
│   └── routes/
│       ├── search.py        # Search endpoint
│       ├── products.py      # Product detail endpoint
│       ├── stores.py        # Store listing
│       └── categories.py    # Category listing
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx           # Landing page
│   │   │   ├── layout.tsx         # Root layout
│   │   │   ├── globals.css        # Global styles
│   │   │   └── search/page.tsx    # Search results page
│   │   ├── components/
│   │   │   ├── SearchBar.tsx
│   │   │   ├── PriceTable.tsx     # Core comparison grid
│   │   │   ├── FilterSidebar.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   └── EmptyState.tsx
│   │   └── lib/
│   │       └── api.ts             # API client + mock fallback
│   ├── package.json
│   ├── tailwind.config.ts
│   ├── next.config.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## Deployment

### Vercel (Frontend)
1. Push to GitHub
2. Import project in Vercel
3. Set `NEXT_PUBLIC_API_URL` environment variable

### Render (Backend)
1. Push to GitHub
2. Create new Render service
3. Add PostgreSQL service (or use SQLite)
4. Set `DATABASE_URL` environment variable
5. Deploy

## Future Enhancements

- [ ] Real-time price scraping from retailer websites
- [ ] AI-powered product matching across stores
- [ ] Price alerts and notifications
- [ ] User accounts and shopping lists
- [ ] Mobile app (React Native)
- [ ] Price history and trends
- [ ] Electronics, fashion, and services categories
