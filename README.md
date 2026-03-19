# rog0x Links

A free URL shortener with analytics. Shorten URLs, track clicks, and view stats.

## Features

- Shorten any URL to a 6-character code
- Real-time click tracking
- Stats page for each link
- Custom slugs (API-supported)
- Dark theme UI

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

### POST /api/shorten

Create a shortened link.

```json
{ "url": "https://example.com", "slug": "optional-custom-slug" }
```

### GET /api/stats/:code

Get click count and metadata for a shortened link.

### GET /:code

Redirects to the original URL and increments the click counter.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- In-memory storage (MVP)
