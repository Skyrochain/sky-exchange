import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { isAuthed, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="candle-divider">
            <span style={{ height: "10px", background: "#6EE7A8" }}></span>
            <span style={{ height: "18px" }}></span>
            <span style={{ height: "14px", background: "#6EE7A8" }}></span>
            <span style={{ height: "22px" }}></span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-paper">
            Sky <span className="text-mint">Exchange</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className="text-sm text-mintDim hover:text-paper transition-colors">
            Markets
          </Link>
          {isAuthed && (
            <>
              <Link to="/dashboard" className="text-sm text-mintDim hover:text-paper transition-colors">
                Dashboard
              </Link>
              <Link to="/trade" className="text-sm text-mintDim hover:text-paper transition-colors">
                Trade
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthed ? (
            <>
              <span className="hidden font-mono text-xs text-mintDim sm:inline">
                {user?.email}
              </span>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="rounded-lg border border-line px-4 py-2 text-sm text-paper hover:border-mint transition-colors"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm text-paper hover:text-mint transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-mint px-4 py-2 text-sm font-semibold text-ink hover:bg-paper transition-colors"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
