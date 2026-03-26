"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useStockTicker } from "./logic/useStockTicker";

export default function StockTickerScene() {
  const { stocks, alerts, ticking, toggleWatch, startStop } = useStockTicker();

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 50% 0%, #0f2027 0%, #0a0a14 70%)", padding: "40px 24px", fontFamily: "var(--font-geist-mono)" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ color: "white", fontWeight: 800, fontSize: 26, margin: 0 }}>📈 Stock Ticker</h1>
          <p style={{ color: "#64748b", fontSize: 13, margin: "6px 0 0" }}>
            Subscribe to stocks you care about — get notified when prices move significantly.
          </p>
          <div style={{ marginTop: 10, padding: "8px 14px", background: "#1e293b", borderRadius: 8, fontSize: 12, color: "#94a3b8", borderLeft: "3px solid #6366f1" }}>
            <strong style={{ color: "#a5b4fc" }}>Pattern:</strong> Each stock is a <em>Subject</em>. Your watchlist entries are <em>Observers</em> — they only receive updates when subscribed.
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          {stocks.map((stock) => (
            <motion.div
              key={stock.symbol}
              animate={ticking && stock.change !== 0 ? { borderColor: stock.change > 0 ? "#22c55e" : "#ef4444" } : {}}
              transition={{ duration: 0.3 }}
              style={{
                background: "#0f172a", borderRadius: 14, padding: "16px 20px",
                border: `1.5px solid ${stock.watching ? (stock.change > 0 ? "#22c55e44" : stock.change < 0 ? "#ef444444" : "#6366f155") : "#ffffff11"}`,
                cursor: "pointer", transition: "border-color 0.3s",
              }}
              onClick={() => toggleWatch(stock.symbol)}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 15 }}>{stock.symbol}</span>
                <span style={{
                  fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
                  background: stock.watching ? "#6366f122" : "#ffffff08",
                  color: stock.watching ? "#a5b4fc" : "#475569",
                  border: `1px solid ${stock.watching ? "#6366f155" : "#ffffff11"}`,
                }}>
                  {stock.watching ? "👁 Watching" : "Watch"}
                </span>
              </div>
              <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ color: "white", fontSize: 22, fontWeight: 800 }}>${stock.price}</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={stock.change}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ fontSize: 13, fontWeight: 600, color: stock.change > 0 ? "#22c55e" : stock.change < 0 ? "#ef4444" : "#64748b" }}
                  >
                    {stock.change > 0 ? "▲" : stock.change < 0 ? "▼" : "—"} {Math.abs(stock.change).toFixed(2)}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Control */}
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 24 }}>
          <button
            onClick={startStop}
            style={{
              background: ticking ? "linear-gradient(135deg,#ef4444,#dc2626)" : "linear-gradient(135deg,#22c55e,#16a34a)",
              border: "none", borderRadius: 10, color: "white", fontWeight: 700,
              padding: "10px 24px", cursor: "pointer", fontSize: 14,
            }}
          >
            {ticking ? "⏹ Stop Market" : "▶ Start Market"}
          </button>
          <span style={{ color: "#475569", fontSize: 12 }}>Click a stock card to toggle watching</span>
        </div>

        {/* Alerts */}
        <div>
          <p style={{ color: "#64748b", fontSize: 12, fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Observer Alerts</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, minHeight: 60 }}>
            <AnimatePresence>
              {alerts.length === 0 && (
                <p style={{ color: "#334155", fontSize: 13, fontStyle: "italic" }}>No alerts yet — watch a stock and start the market</p>
              )}
              {alerts.map((a) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                    background: a.type === "up" ? "#14532d22" : "#450a0a22",
                    border: `1px solid ${a.type === "up" ? "#22c55e33" : "#ef444433"}`,
                    color: a.type === "up" ? "#4ade80" : "#f87171",
                  }}
                >
                  {a.message}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
