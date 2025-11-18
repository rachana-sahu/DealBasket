# 🛒 DealBasket

DealBasket is a web application that helps users **compare grocery & convenience item prices** across multiple quick-commerce platforms like **Blinkit, Zepto, Zomato, Instamart**, etc., and directly jump to the merchant page to buy. It helps you find the **lowest price**, **fastest delivery**, and **best platform** — saving both **time and money**. 💸⚡

---

## ✨ Key Features

* 🔍 **Multi-store price comparison** — compares prices from Blinkit, Zepto, Zomato, Instamart side-by-side.
* 🛒 **Direct buy links** — open the product instantly on the merchant site.
* 🤖 **Smart search & matching** — fuzzy product matching across stores.
* 🎚️ **Filters & sorting** — sort by price, delivery time, availability.
* 📉 **Price history & alerts (optional)** — track price trends and get drop alerts.
* 📱 **Responsive UI** — smooth experience on both mobile and desktop.
* ⚡ **Lightweight caching** — faster responses with reduced API hits.

---

## 🧰 Tech Stack

* **💻 Frontend:** React (Vite) / Next.js, Tailwind CSS
* **🧪 Backend:** Node.js + Express or Fastify
* **🤖 Scrapers:** Puppeteer / Playwright (or official APIs)
* **🗄️ Database / Cache:** PostgreSQL, Redis
* **🚀 Deployment:** Vercel / Netlify / DigitalOcean / AWS

---

## ⚙️ How It Works

1. 🔎 User searches for a product.
2. 🗃️ Backend checks cache; if stale, it fetches fresh data.
3. 🧩 Platform scrapers return product lists.
4. 🧠 Fuzzy matching maps similar products together.
5. 📊 Results are sorted (price, delivery time, etc.).
6. 🛒 User clicks and is redirected to the store's product page.

---

## 📦 Prerequisites

* Node.js >= 18
* npm or yarn
* Redis (optional but recommended)
* PostgreSQL (optional)

---

## 🛠️ Quick Local Setup

```bash
# 1. Clone
git clone https://github.com/<your-org>/dealbasket.git
cd dealbasket

# 2. Install frontend and backend dependencies
cd backend && npm install
cd ../frontend && npm install

# 3. Environment variables
# (create .env files for backend and frontend)

# 4. Start servers (in separate terminals)
cd backend && npm run dev
cd frontend && npm run dev
```

---

## 🔐 Environment Variables

* `PORT` — backend port (default: 4000)
* `DATABASE_URL` — Postgres connection
* `REDIS_URL` — Redis connection
* `AFFILIATE_KEYS_JSON` — affiliate config
* `SCRAPE_USER_AGENT` — scraper user agent
* `CACHE_TTL_SECONDS` — cache expiry

---

## 📡 API Endpoints

* `GET /api/search?q={query}&limit={n}` — search across platforms
* `GET /api/product/{id}` — unified product details
* `POST /api/alerts` — create price alerts
* `GET /api/health` — health check

---

## 🎯 Product Matching & Accuracy

To improve product mapping:

* Normalize product names
* Compare brand, weight, size
* Use string similarity algorithms
* Allow manual overrides via admin tools

---

## 🚦 Caching & Rate Limiting

* Cache search results to reduce scraper load
* Use Redis for rate limiting
* Follow platform guidelines & robots.txt

---

## 🚀 Deployment Notes

* Use separate environment variables for production
* Enable health checks & auto-scaling
* Use HTTPS & secure cookies
* Monitor scraper performance
