# Deployment Guide: UAE Price Compare

## Architecture
- **Frontend**: Cloudflare Pages (static Next.js)
- **Backend**: Railway (Python FastAPI + SQLite)
- **Domain**: UAEPRICES.LIVEMEREJA.UK

---

## Step 1: Deploy Backend to Railway

### 1.1 Push backend to GitHub
```bash
cd retail/backend
git init
git add .
git commit -m "Initial backend"
git remote add origin https://github.com/YOUR_USERNAME/uae-price-backend.git
git push -u origin main
```

### 1.2 Deploy on Railway
1. Go to https://railway.app
2. Click **New Project** → **Deploy from GitHub**
3. Select your `uae-price-backend` repo
4. Railway auto-detects Python
5. Go to **Settings** → **Environment**:
   - Add: `DATABASE_URL` = `sqlite+aiosqlite:///./retail_prices.db`
6. Railway will build and deploy
7. Copy your backend URL (e.g., `https://uae-price-backend.up.railway.app`)
8. Test: `curl https://YOUR_URL/api/health`

---

## Step 2: Deploy Frontend to Cloudflare Pages

### 2.1 Push frontend to GitHub
```bash
cd retail/frontend
git init
git add .
git commit -m "Initial frontend"
git remote add origin https://github.com/YOUR_USERNAME/uae-price-frontend.git
git push -u origin main
```

### 2.2 Build for production
```bash
# Set your Railway backend URL
set NEXT_PUBLIC_API_URL=https://YOUR_RAILWAY_URL.up.railway.app

# Build
npm run build
```

### 2.3 Deploy to Cloudflare Pages
1. Go to https://dash.cloudflare.com → **Workers & Pages** → **Create**
2. Click **Pages** tab → **Connect to Git**
3. Select your `uae-price-frontend` repo
4. Configure build:
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Environment variables**:
     - `NEXT_PUBLIC_API_URL` = `https://YOUR_RAILWAY_URL.up.railway.app`
5. Click **Save and Deploy**
6. Wait for deployment (~2 minutes)

---

## Step 3: Custom Domain UAEPRICES.LIVEMEREJA.UK

### 3.1 Add domain to Cloudflare Pages
1. Go to your Cloudflare Pages project
2. Click **Custom domains** → **Setup custom domain**
3. Enter: `UAEPRICES.LIVEMEREJA.UK`
4. Cloudflare will verify DNS

### 3.2 Configure DNS
If `LIVEMEREJA.UK` is already on Cloudflare:
1. Go to **DNS** for `livemereja.uk`
2. Add CNAME record:
   - **Name**: `uaeprices`
   - **Target**: `YOUR_PROJECT.pages.dev`
   - **Proxy**: Proxied (orange cloud)

If `LIVEMEREJA.UK` is NOT on Cloudflare:
1. Transfer nameservers to Cloudflare first, or
2. Add CNAME at your current DNS provider

### 3.3 Verify
- Wait 5 minutes for DNS propagation
- Visit https://UAEPRICES.LIVEMEREJA.UK
- Test search functionality

---

## Quick Deploy (CLI)

### Install tools
```bash
npm install -g wrangler
wrangler login
```

### Deploy frontend
```bash
cd retail/frontend
set NEXT_PUBLIC_API_URL=https://YOUR_RAILWAY_URL.up.railway.app
npm run build
npx wrangler pages deploy ./out --project-name=uae-price-compare
```

### Add custom domain via CLI
```bash
npx wrangler pages domain add uaeprices.livemereja.uk --project-name=uae-price-compare
```

---

## Environment Variables

| Variable | Where | Value |
|----------|-------|-------|
| `NEXT_PUBLIC_API_URL` | Cloudflare Pages | `https://YOUR_RAILWAY_URL.up.railway.app` |
| `DATABASE_URL` | Railway | `sqlite+aiosqlite:///./retail_prices.db` |

---

## Troubleshooting

**Frontend shows "No results"**
- Check `NEXT_PUBLIC_API_URL` is set correctly in Cloudflare Pages
- Verify backend is running: `curl YOUR_RAILWAY_URL/api/health`

**CORS errors**
- Backend already has CORS enabled for all origins

**Custom domain not working**
- DNS propagation can take up to 24 hours
- Verify CNAME record is correct
- Check Cloudflare Pages project domain settings
