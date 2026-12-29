# Dominó Republic — Redesigned Website & Global Player Rankings

Modern, responsive redesign for **Dominó Republic** (by SLH Apps) on iOS and Android, featuring an interactive global player leaderboard, bilingual **English / Spanish (`EN` / `ES`)** support, official game screenshots, and clean static deployment.

## What's Included
- `index.html` — Redesigned landing page with Hero, Global Player Rankings, 4 Regional Game Modes (República Dominicana, Puerto Rico, Latino, Juego Individual), Features, Interactive Screenshot Lightbox, Download CTA, and Support/Legal modals.
- `styles.css` — Modern dark-luxury Caribbean gaming UI with zero hero overlap, responsive mobile drawer, and gold/silver/bronze Top 3 podium cards.
- `app.js` — Interactive leaderboard filtering (mode, timeframe, iOS/Android platform, live search), column sorting, player detail modal, and instant `EN` / `ES` switching.
- `data/rankings.json` — Structured leaderboard dataset ready to be replaced by a live API endpoint.
- `assets/images/` — Official Dominó Republic logo and in-game screenshots bundled locally.

## Connecting Live iOS & Android Player Rankings
Open `app.js` and update the first constant to point to your live backend endpoint (Firebase Cloud Functions, Supabase, PlayFab, or custom REST API):

```js
const RANKINGS_API_URL = 'https://api.slhapps.com/dominorepublic/rankings';
```

Return JSON matching `data/rankings.json`:

```json
{
  "season": "Season 12 — Caribbean Cup",
  "updatedAt": "2026-12-28T22:00:00Z",
  "totalRankedPlayers": 48290,
  "players": [
    {
      "id": "p-001",
      "username": "ElCapicuaRD",
      "tag": "#8091",
      "country": "DO",
      "countryName": "Dominican Republic",
      "flag": "🇩🇴",
      "platform": "ios",
      "mode": "rd",
      "rating": 2485,
      "monthlyRating": 1140,
      "weeklyRating": 395,
      "wins": 1482,
      "losses": 318,
      "capicuas": 214,
      "trancas": 97,
      "streak": 11,
      "bestStreak": 24,
      "tier": "Grandmaster",
      "favoriteTile": "Gold & Obsidian",
      "recentForm": ["W", "W", "W", "W", "W"]
    }
  ]
}
```

## Deploying
Upload the entire `domino-republic-website/` folder directly to `https://www.slhapps.com/dominorepublic/` (or any static host such as Netlify, Vercel, Cloudflare Pages, or GitHub Pages). No build step is required.
