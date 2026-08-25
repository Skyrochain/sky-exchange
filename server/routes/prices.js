const express = require("express");
const fetch = require("node-fetch");

const router = express.Router();

// Maps our internal asset symbols to CoinGecko ids.
const ASSET_IDS = {
  BTC: "bitcoin",
  ETH: "ethereum",
  BNB: "binancecoin",
  SOL: "solana",
};

let cache = { data: null, fetchedAt: 0 };
const CACHE_MS = 15_000; // refresh at most every 15s to be a good API citizen

async function getLivePrices() {
  const now = Date.now();
  if (cache.data && now - cache.fetchedAt < CACHE_MS) {
    return cache.data;
  }

  const ids = Object.values(ASSET_IDS).join(",");
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`;

  const resp = await fetch(url);
  if (!resp.ok) {
    // Fall back to last known cache (or a static snapshot) rather than failing hard.
    if (cache.data) return cache.data;
    throw new Error(`CoinGecko request failed: ${resp.status}`);
  }
  const json = await resp.json();

  const data = {};
  for (const [symbol, geckoId] of Object.entries(ASSET_IDS)) {
    const entry = json[geckoId];
    if (entry) {
      data[symbol] = {
        usd: entry.usd,
        change24h: entry.usd_24h_change ?? 0,
      };
    }
  }
  data.USDT = { usd: 1, change24h: 0 };

  cache = { data, fetchedAt: now };
  return data;
}

router.get("/", async (req, res) => {
  try {
    const prices = await getLivePrices();
    res.json({ prices, asOf: new Date().toISOString() });
  } catch (err) {
    res.status(502).json({ error: "Could not fetch live prices right now" });
  }
});

module.exports = { router, getLivePrices, ASSET_IDS };
