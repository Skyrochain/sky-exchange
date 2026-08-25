import React, { useEffect, useState } from "react";
import { api } from "../lib/api.js";

export default function PriceTicker() {
  const [prices, setPrices] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const data = await api.getPrices();
        if (mounted) setPrices(data.prices);
      } catch {
        // Silent fail on the ticker — dashboard/trade pages surface real errors.
      }
    }
    load();
    const id = setInterval(load, 20000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);

  const assets = ["BTC", "ETH", "BNB", "SOL", "USDT"];
  const items = prices
    ? assets.map((a) => ({ asset: a, ...prices[a] }))
    : assets.map((a) => ({ asset: a, usd: null, change24h: 0 }));

  const row = (keyPrefix) => (
    <div className="ledger-track">
      {[...items, ...items].map((item, i) => (
        <div
          key={`${keyPrefix}-${i}`}
          className="flex items-center gap-2 border-r border-line px-6 py-3 font-mono text-sm whitespace-nowrap"
        >
          <span className="text-paper">{item.asset}</span>
          <span className="text-mintDim">
            {item.usd != null ? `$${item.usd.toLocaleString(undefined, { maximumFractionDigits: 2 })}` : "—"}
          </span>
          <span className={item.change24h >= 0 ? "text-mint" : "text-rose"}>
            {item.change24h != null ? `${item.change24h >= 0 ? "▲" : "▼"} ${Math.abs(item.change24h).toFixed(2)}%` : ""}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-line bg-surface">
      {row("tape")}
    </div>
  );
}
