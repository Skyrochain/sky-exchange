const express = require("express");
const { db } = require("../db");
const { requireAuth } = require("../middleware/auth");
const { getLivePrices, ASSET_IDS } = require("./prices");

const router = express.Router();

const TRADABLE_BASE_ASSETS = Object.keys(ASSET_IDS); // BTC, ETH, BNB, SOL
const QUOTE_ASSET = "USDT";

function getBalance(userId, asset) {
  const row = db
    .prepare("SELECT balance FROM wallets WHERE user_id = ? AND asset = ?")
    .get(userId, asset);
  return row ? row.balance : 0;
}

function setBalance(userId, asset, balance) {
  db.prepare(
    `INSERT INTO wallets (user_id, asset, balance) VALUES (?, ?, ?)
     ON CONFLICT(user_id, asset) DO UPDATE SET balance = excluded.balance`
  ).run(userId, asset, balance);
}

// POST /api/trade  { side: 'buy'|'sell', baseAsset: 'BTC', amount: 0.01 }
// This is a SIMULATED market order: it executes instantly at the current
// live reference price and moves simulated balances only. No real funds,
// custody, or external order books are involved.
router.post("/", requireAuth, async (req, res) => {
  const { side, baseAsset, amount } = req.body || {};

  if (!["buy", "sell"].includes(side)) {
    return res.status(400).json({ error: "side must be 'buy' or 'sell'" });
  }
  if (!TRADABLE_BASE_ASSETS.includes(baseAsset)) {
    return res.status(400).json({ error: `baseAsset must be one of ${TRADABLE_BASE_ASSETS.join(", ")}` });
  }
  const amt = Number(amount);
  if (!Number.isFinite(amt) || amt <= 0) {
    return res.status(400).json({ error: "amount must be a positive number" });
  }

  let prices;
  try {
    prices = await getLivePrices();
  } catch {
    return res.status(502).json({ error: "Could not fetch a live price to execute this order" });
  }

  const price = prices[baseAsset]?.usd;
  if (!price) {
    return res.status(502).json({ error: "Price unavailable for this asset right now" });
  }

  const total = amt * price;
  const userId = req.userId;

  const baseBalance = getBalance(userId, baseAsset);
  const quoteBalance = getBalance(userId, QUOTE_ASSET);

  if (side === "buy") {
    if (quoteBalance < total) {
      return res.status(400).json({ error: "Insufficient USDT balance for this order" });
    }
  } else {
    if (baseBalance < amt) {
      return res.status(400).json({ error: `Insufficient ${baseAsset} balance for this order` });
    }
  }

  const tx = db.transaction(() => {
    if (side === "buy") {
      setBalance(userId, QUOTE_ASSET, quoteBalance - total);
      setBalance(userId, baseAsset, baseBalance + amt);
    } else {
      setBalance(userId, baseAsset, baseBalance - amt);
      setBalance(userId, QUOTE_ASSET, quoteBalance + total);
    }

    return db
      .prepare(
        `INSERT INTO orders (user_id, side, base_asset, quote_asset, amount, price, total, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'filled')`
      )
      .run(userId, side, baseAsset, QUOTE_ASSET, amt, price, total);
  });

  const info = tx();

  res.status(201).json({
    order: {
      id: info.lastInsertRowid,
      side,
      baseAsset,
      quoteAsset: QUOTE_ASSET,
      amount: amt,
      price,
      total,
      status: "filled",
    },
  });
});

module.exports = router;
