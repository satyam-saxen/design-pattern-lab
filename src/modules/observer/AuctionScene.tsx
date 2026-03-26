"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useAuction } from "./logic/useAuction";

export default function AuctionScene() {
  const { bidders, currentPrice, history, item, sold, toggleWatch, placeBid, sellItem, reset } = useAuction();

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 50% 0%, #1a1000 0%, #0a0a14 70%)", padding: "40px 24px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h1 style={{ color: "white", fontWeight: 800, fontSize: 26, margin: 0 }}>🔨 Live Auction</h1>
        <p style={{ color: "#64748b", fontSize: 13, margin: "6px 0 16px" }}>
          Bidders register interest in an item. When a bid is placed, all watching bidders are notified.
        </p>
        <div style={{ marginBottom: 24, padding: "8px 14px", background: "#1e293b", borderRadius: 8, fontSize: 12, color: "#94a3b8", borderLeft: "3px solid #f59e0b" }}>
          <strong style={{ color: "#fcd34d" }}>Pattern:</strong> The auction item is the <em>Subject</em>. Bidders are <em>Observers</em> — only those watching receive bid updates and can respond.
        </div>

        {/* Item + price */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 28 }}>
          <motion.div
            animate={sold ? {} : { boxShadow: ["0 0 20px #f59e0b44", "0 0 50px #f59e0baa", "0 0 20px #f59e0b44"] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              fontSize: 56, width: 100, height: 100, borderRadius: 20,
              background: "#1e293b", border: `2px solid ${sold ? "#22c55e55" : "#f59e0b55"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            {item.split(" ")[0]}
          </motion.div>
          <p style={{ color: "#94a3b8", fontSize: 14, margin: "10px 0 4px" }}>{item.split(" ").slice(1).join(" ")}</p>
          <motion.p
            key={currentPrice}
            initial={{ scale: 1.3, color: "#fcd34d" }}
            animate={{ scale: 1, color: "#f59e0b" }}
            style={{ fontSize: 32, fontWeight: 800, margin: 0 }}
          >
            ${currentPrice}
          </motion.p>
          {sold && <p style={{ color: "#22c55e", fontWeight: 700, fontSize: 16, marginTop: 4 }}>🎉 SOLD!</p>}
        </div>

        {/* Bidders */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
          {bidders.map((b) => (
            <div
              key={b.id}
              style={{
                background: "#0f172a", borderRadius: 14, padding: "14px 16px",
                border: `1.5px solid ${b.watching ? "#f59e0b44" : "#ffffff11"}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 22 }}>{b.emoji}</span>
                <button
                  onClick={() => toggleWatch(b.id)}
                  style={{
                    background: b.watching ? "#f59e0b22" : "#ffffff08",
                    border: `1px solid ${b.watching ? "#f59e0b55" : "#ffffff11"}`,
                    borderRadius: 20, color: b.watching ? "#fcd34d" : "#475569",
                    padding: "3px 10px", cursor: "pointer", fontSize: 11, fontWeight: 700,
                  }}
                >
                  {b.watching ? "👁 Watching" : "Watch"}
                </button>
              </div>
              <p style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 14, margin: "0 0 6px" }}>{b.name}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#475569", fontSize: 12 }}>
                  {b.lastBid ? `Last bid: $${b.lastBid}` : "No bids yet"}
                </span>
                <button
                  onClick={() => placeBid(b.id)}
                  disabled={!b.watching || sold}
                  style={{
                    background: b.watching && !sold ? "linear-gradient(135deg,#f59e0b,#d97706)" : "#1e293b",
                    border: "none", borderRadius: 8, color: b.watching && !sold ? "white" : "#334155",
                    padding: "5px 12px", cursor: b.watching && !sold ? "pointer" : "not-allowed",
                    fontSize: 12, fontWeight: 700,
                  }}
                >
                  Bid
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          {!sold ? (
            <button
              onClick={sellItem}
              style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)", border: "none", borderRadius: 10, color: "white", fontWeight: 700, padding: "10px 24px", cursor: "pointer", fontSize: 14 }}
            >
              🔨 Sell Item
            </button>
          ) : (
            <button
              onClick={reset}
              style={{ background: "linear-gradient(135deg,#6366f1,#a855f7)", border: "none", borderRadius: 10, color: "white", fontWeight: 700, padding: "10px 24px", cursor: "pointer", fontSize: 14 }}
            >
              🔄 New Auction
            </button>
          )}
        </div>

        {/* Bid history */}
        <div>
          <p style={{ color: "#64748b", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Bid History</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <AnimatePresence>
              {history.length === 0 && <p style={{ color: "#334155", fontSize: 13, fontStyle: "italic" }}>No bids yet — watch an item and place a bid</p>}
              {history.map((h, i) => (
                <motion.div
                  key={h.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{
                    display: "flex", justifyContent: "space-between",
                    background: i === 0 ? "#f59e0b11" : "#0f172a",
                    border: `1px solid ${i === 0 ? "#f59e0b33" : "#ffffff08"}`,
                    borderRadius: 8, padding: "8px 14px", fontSize: 13,
                  }}
                >
                  <span style={{ color: "#94a3b8" }}>{h.bidder}</span>
                  <span style={{ color: i === 0 ? "#fcd34d" : "#64748b", fontWeight: 700 }}>${h.amount}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
