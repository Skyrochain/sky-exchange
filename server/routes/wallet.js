const express = require("express");
const { db } = require("../db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/", requireAuth, (req, res) => {
  const wallets = db
    .prepare("SELECT asset, balance FROM wallets WHERE user_id = ? ORDER BY asset")
    .all(req.userId);
  res.json({ wallets });
});

router.get("/orders", requireAuth, (req, res) => {
  const orders = db
    .prepare(
      "SELECT id, side, base_asset, quote_asset, amount, price, total, status, created_at FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 100"
    )
    .all(req.userId);
  res.json({ orders });
});

module.exports = router;
