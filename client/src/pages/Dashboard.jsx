import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../lib/api.js";

export default function Dashboard() {
  const { token, user } = useAuth();
  const [wallets, setWallets] = useState([]);
  const [orders, setOrders] = useState([]);
  const [prices, setPrices] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadAll() {
    setError("");
    try {
      const [walletsRes, ordersRes, pricesRes] = await Promise.all([
        api.getWallets(token),
        api.getOrders(token),
        api.getPrices(),
      ]);
      setWallets(walletsRes.wallets);
      setOrders(ordersRes.orders);
      setPrices(pricesRes.prices);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
    const id = setInterval(loadAll, 20000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalUsdValue = wallets.reduce((sum, w) => {
    const px = w.asset === "USDT" ? 1 : prices[w.asset]?.usd || 0;
    return sum + w.balance * px;
  }, 0);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-mintDim">
            Welcome back
          </p>
          <h1 className="font-display text-2xl font-semibold text-paper">
            {user?.fullName || "Trader"}
          </h1>
        </div>
        <Link
          to="/trade"
          className="rounded-lg bg-mint px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper transition-colors"
        >
          Go to trade
        </Link>
      </div>

      {error && (
        <p className="mb-6 rounded-lg border border-rose/40 bg-rose/10 px-4 py-2 text-sm text-rose">
          {error}
        </p>
      )}

      <div className="mb-10 rounded-2xl border border-line bg-surface p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-mintDim">
          Estimated portfolio value
        </p>
        <p className="mt-2 font-mono text-3xl font-semibold text-mint">
          ${totalUsdValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
        </p>
        <p className="mt-1 text-xs text-mintDim">Simulated balances, priced from live market data.</p>
      </div>

      <div className="mb-10">
        <h2 className="mb-4 font-display text-lg font-semibold text-paper">Balances</h2>
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-mintDim">
              <tr>
                <th className="px-4 py-3 font-medium">Asset</th>
                <th className="px-4 py-3 font-medium">Balance</th>
                <th className="px-4 py-3 font-medium">Price (USD)</th>
                <th className="px-4 py-3 font-medium">Value (USD)</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-mintDim">
                    Loading balances…
                  </td>
                </tr>
              ) : (
                wallets.map((w) => {
                  const px = w.asset === "USDT" ? 1 : prices[w.asset]?.usd || 0;
                  return (
                    <tr key={w.asset} className="border-t border-line">
                      <td className="px-4 py-3 text-paper">{w.asset}</td>
                      <td className="px-4 py-3 text-paper">{w.balance.toLocaleString(undefined, { maximumFractionDigits: 6 })}</td>
                      <td className="px-4 py-3 text-mintDim">${px.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                      <td className="px-4 py-3 text-mint">
                        ${(w.balance * px).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="mb-4 font-display text-lg font-semibold text-paper">Recent orders</h2>
        <div className="overflow-hidden rounded-xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-mintDim">
              <tr>
                <th className="px-4 py-3 font-medium">Time</th>
                <th className="px-4 py-3 font-medium">Side</th>
                <th className="px-4 py-3 font-medium">Pair</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Total</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-mintDim">
                    No orders yet — head to Trade to place your first one.
                  </td>
                </tr>
              ) : (
                orders.map((o) => (
                  <tr key={o.id} className="border-t border-line">
                    <td className="px-4 py-3 text-mintDim">
                      {new Date(o.created_at).toLocaleString()}
                    </td>
                    <td className={`px-4 py-3 ${o.side === "buy" ? "text-mint" : "text-rose"}`}>
                      {o.side.toUpperCase()}
                    </td>
                    <td className="px-4 py-3 text-paper">{o.base_asset}/{o.quote_asset}</td>
                    <td className="px-4 py-3 text-paper">{o.amount}</td>
                    <td className="px-4 py-3 text-mintDim">${o.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                    <td className="px-4 py-3 text-paper">${o.total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
