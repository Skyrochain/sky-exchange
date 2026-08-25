# Sky Exchange

A modern USDT / crypto exchange web app: React + Tailwind frontend, Node/Express
+ SQLite backend, with a live price feed and a **simulated** trading engine
(instant fills against real market prices, but no real funds or custody).

Starting a real, licensed exchange that handles actual customer funds involves
KYC/AML compliance, money-transmitter licensing, and serious custody security
that go well beyond a codebase — so this is built as a fully working demo/MVP
you can extend. Swap the simulated wallet logic for a real custody/payment
provider once you're ready to handle real money.

## Structure

```
sky-exchange/
  server/   Express API — auth, wallets, live prices, order execution
  client/   React (Vite) frontend — landing, auth, dashboard, trade
```

## 1. Backend setup

```bash
cd server
npm install
cp .env.example .env
# open .env and set JWT_SECRET to a long random string
npm run dev
```

The API runs at `http://localhost:4000`. Health check: `GET /api/health`.

## 2. Frontend setup

In a second terminal:

```bash
cd client
npm install
npm run dev
```

The app runs at `http://localhost:5173` and talks to the API above.

## How trading works

- New accounts start with **10,000 demo USDT** (no real money involved).
- Prices are fetched live from CoinGecko's public API for BTC, ETH, BNB, SOL.
- Placing an order executes instantly at the current live price and updates
  your simulated USDT/coin balances — a real matching engine, order book, and
  custody integration would replace this for production use with real funds.

## Tech stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express, better-sqlite3, JWT auth, bcrypt
- **Prices:** CoinGecko public API (no key required)

## Design

Theme: dark green background (`#08120D` / `#0F1F17`), light mint-green accent
(`#6EE7A8`), monospace price data — a "trading ledger" look. Tokens live in
`client/tailwind.config.js` if you want to adjust the palette.

## Next steps for production

- Replace demo wallets with a real custody/payment provider (this is the part
  requiring regulatory licensing in most jurisdictions).
- Add KYC/identity verification before enabling real withdrawals.
- Move JWT secret and any provider keys into a proper secrets manager.
- Add rate limiting and 2FA on auth endpoints.
- Move from SQLite to Postgres for concurrent production traffic.
