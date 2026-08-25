const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "sky_exchange.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS wallets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    asset TEXT NOT NULL,
    balance REAL NOT NULL DEFAULT 0,
    UNIQUE(user_id, asset),
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    side TEXT NOT NULL,          -- 'buy' or 'sell'
    base_asset TEXT NOT NULL,    -- e.g. 'BTC'
    quote_asset TEXT NOT NULL,   -- e.g. 'USDT'
    amount REAL NOT NULL,        -- amount of base_asset traded
    price REAL NOT NULL,         -- quote price per 1 base_asset at execution
    total REAL NOT NULL,         -- amount * price
    status TEXT NOT NULL DEFAULT 'filled',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

// Starting balances for newly registered users (demo/simulated funds).
const STARTING_BALANCES = {
  USDT: 10000,
  BTC: 0,
  ETH: 0,
  BNB: 0,
  SOL: 0,
};

function seedWallets(userId) {
  const insert = db.prepare(
    "INSERT OR IGNORE INTO wallets (user_id, asset, balance) VALUES (?, ?, ?)"
  );
  const tx = db.transaction(() => {
    for (const [asset, balance] of Object.entries(STARTING_BALANCES)) {
      insert.run(userId, asset, balance);
    }
  });
  tx();
}

module.exports = { db, seedWallets, STARTING_BALANCES };
