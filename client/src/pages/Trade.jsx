import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../lib/api.js";

const BASE_ASSETS = ["BTC", "ETH", "BNB", "SOL"];

export default function Trade() {
  const { token } = useAuth();
  const [side, setSide] = useState("buy");
  const [baseAsset, setBaseAsset] = useState("BTC");
  const [amount, setAmount] = useState("");
  const [prices, setPrices] = useState({});
  const [wallets, setWallets] = useState([]);
  const [message, setMessage] = useState(null); // { type: 'success'|'error', text }
  const [submitting, setSubmitting] = useState(false);

  async function refresh() {
    try {
      const [pricesRes, walletsRes] = await Promise.all([api.getPrices(), api.getWallets(token)]);
      setPrices(pricesRes.prices);
      setWallets(walletsRes.wallets);
    } catch {
      // handled inline on submit; ticker just won't update this cycle
    }
  }

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, 15000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const price = prices[baseAsset]?.usd || 0;
  const amt = Number(amount) || 0;
  const estTotal = amt * price;

  const usdtBalance = wallets.find((w) => w.asset === "USDT")?.balance || 0;
  const baseBalance = wallets.find((w) => w.asset === baseAsset)?.balance || 0;

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    if (amt <= 0) {
      setMessage({ type: "error", text: "Enter an amount greater than zero." });
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.placeTrade(token, { side, baseAsset, amount: amt });
      setMessage({
        type: "success",
        text: `Filled: ${res.order.side.toUpperCase()} ${res.order.amount} ${res.order.baseAsset} at $${res.order.price.toFixed(2)}`,
      });
      setAmount("");
      refresh();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-display text-2xl font-semibold text-paper">Trade</h1>
      <p className="mt-1 text-sm text-mintDim">
        Market orders fill instantly at the live reference price.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 rounded-2xl border border-line bg-surface p-6">
        <div className="mb-6 grid grid-cols-2 gap-2 rounded-lg bg-ink p-1">
          <button
            type="button"
            onClick={() => setSide("buy")}
            className={`rounded-md py-2 text-sm font-semibold transition-colors ${
              side === "buy" ? "bg-mint text-ink" : "text-mintDim hover:text-paper"
            }`}
          >
            Buy
          </button>
          <button
            type="button"
            onClick={() => setSide("sell")}
            className={`rounded-md py-2 text-sm font-semibold transition-colors ${
              side === "sell" ? "bg-rose text-ink" : "text-mintDim hover:text-paper"
            }`}
          >
            Sell
          </button>
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-mintDim">
            Asset
          </label>
          <select
            value={baseAsset}
            onChange={(e) => setBaseAsset(e.target.value)}
            className="w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper outline-none focus:border-mint"
          >
            {BASE_ASSETS.map((a) => (
              <option key={a} value={a}>
                {a} / USDT
              </option>
            ))}
          </select>
        </div>

        <div className="mb-2">
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-mintDim">
            Amount ({baseAsset})
          </label>
          <input
            type="number"
            step="any"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full rounded-lg border border-line bg-ink px-4 py-3 font-mono text-sm text-paper outline-none focus:border-mint"
          />
        </div>

        <p className="mb-6 text-xs text-mintDim">
          Available: {side === "buy" ? `${usdtBalance.toLocaleString()} USDT` : `${baseBalance} ${baseAsset}`}
        </p>

        <div className="mb-6 space-y-2 rounded-lg border border-line bg-ink p-4 font-mono text-sm">
          <div className="flex justify-between">
            <span className="text-mintDim">Live price</span>
            <span className="text-paper">${price.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-mintDim">Estimated total</span>
            <span className="text-paper">${estTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
          </div>
        </div>

        {message && (
          <p
            className={`mb-4 rounded-lg border px-4 py-2 text-sm ${
              message.type === "success"
                ? "border-mint/40 bg-mint/10 text-mint"
                : "border-rose/40 bg-rose/10 text-rose"
            }`}
          >
            {message.text}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={`w-full rounded-lg px-4 py-3 text-sm font-semibold transition-colors disabled:opacity-60 ${
            side === "buy" ? "bg-mint text-ink hover:bg-paper" : "bg-rose text-ink hover:opacity-90"
          }`}
        >
          {submitting ? "Placing order…" : `${side === "buy" ? "Buy" : "Sell"} ${baseAsset}`}
        </button>
      </form>
    </div>
  );
}
