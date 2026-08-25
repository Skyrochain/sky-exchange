import React from "react";
import { Link } from "react-router-dom";
import PriceTicker from "../components/PriceTicker.jsx";

const FEATURES = [
  {
    title: "Instant execution",
    body: "Orders fill against live reference prices the moment you place them — no waiting on an order book.",
  },
  {
    title: "USDT-settled",
    body: "Every market quotes and settles in USDT, so your balance sheet stays in one unit of account.",
  },
  {
    title: "Full ledger, always visible",
    body: "Every fill is logged with price, size, and timestamp. Your history is never hidden behind a paywall.",
  },
];

export default function Landing() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-mintDim">
              USDT · BTC · ETH · BNB · SOL
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-paper md:text-5xl">
              A calmer place to
              <br />
              trade your <span className="text-mint">USDT</span>.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-mintDim">
              Sky Exchange gives you one clean ledger for moving between USDT and the
              major coins — live pricing, instant fills, and a full record of
              every trade you make.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Link
                to="/register"
                className="rounded-lg bg-mint px-6 py-3 text-sm font-semibold text-ink shadow-glow hover:bg-paper transition-colors"
              >
                Open an account
              </Link>
              <Link
                to="/login"
                className="rounded-lg border border-line px-6 py-3 text-sm text-paper hover:border-mint transition-colors"
              >
                Sign in
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-mintDim">
                Order ticket preview
              </span>
              <span className="candle-divider">
                <span style={{ height: "8px" }}></span>
                <span style={{ height: "16px", background: "#6EE7A8" }}></span>
                <span style={{ height: "12px" }}></span>
              </span>
            </div>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex justify-between border-b border-line pb-3">
                <span className="text-mintDim">Pair</span>
                <span className="text-paper">BTC / USDT</span>
              </div>
              <div className="flex justify-between border-b border-line pb-3">
                <span className="text-mintDim">Side</span>
                <span className="text-mint">Buy</span>
              </div>
              <div className="flex justify-between border-b border-line pb-3">
                <span className="text-mintDim">Amount</span>
                <span className="text-paper">0.0150 BTC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-mintDim">Est. total</span>
                <span className="text-paper">≈ 1,020.44 USDT</span>
              </div>
            </div>
            <div className="mt-6 rounded-lg bg-ink p-3 text-center font-mono text-xs text-mintDim">
              Live in your account after sign in
            </div>
          </div>
        </div>
      </section>

      <PriceTicker />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-center gap-3">
          <span className="candle-divider">
            <span style={{ height: "10px" }}></span>
            <span style={{ height: "20px", background: "#6EE7A8" }}></span>
            <span style={{ height: "14px" }}></span>
          </span>
          <h2 className="font-display text-2xl font-semibold text-paper">
            Built for people who watch their ledger
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="font-display text-lg font-semibold text-mint">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mintDim">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="font-display text-2xl font-semibold text-paper">
            Every new account starts with 10,000 demo USDT
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-mintDim">
            Sky Exchange runs on simulated balances so you can learn the flow —
            live prices, real order logic — before anything touches real funds.
          </p>
          <Link
            to="/register"
            className="mt-6 inline-block rounded-lg bg-mint px-6 py-3 text-sm font-semibold text-ink hover:bg-paper transition-colors"
          >
            Create your account
          </Link>
        </div>
      </section>
    </div>
  );
}
