"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useNotificationCenter } from "./logic/useNotificationCenter";

export default function NotificationCenterScene() {
  const { channels, notifications, toggleChannel, trigger, clear } = useNotificationCenter();

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 50% 0%, #1a0a2e 0%, #0a0a14 70%)", padding: "40px 24px" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <h1 style={{ color: "white", fontWeight: 800, fontSize: 26, margin: 0 }}>🔔 Notification Center</h1>
        <p style={{ color: "#64748b", fontSize: 13, margin: "6px 0 16px" }}>
          An app event notifies only the delivery channels you've enabled.
        </p>
        <div style={{ marginBottom: 24, padding: "8px 14px", background: "#1e293b", borderRadius: 8, fontSize: 12, color: "#94a3b8", borderLeft: "3px solid #a855f7" }}>
          <strong style={{ color: "#d8b4fe" }}>Pattern:</strong> The app is the <em>Subject</em>. Each delivery channel (Email, Push, SMS…) is an <em>Observer</em> — only enabled ones receive the event.
        </div>

        {/* Channels */}
        <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
          {channels.map((ch) => (
            <button
              key={ch.id}
              onClick={() => toggleChannel(ch.id)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: ch.enabled ? "#a855f722" : "#ffffff08",
                border: `1.5px solid ${ch.enabled ? "#a855f755" : "#ffffff11"}`,
                borderRadius: 12, padding: "10px 18px", cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              <span style={{ fontSize: 20 }}>{ch.icon}</span>
              <div style={{ textAlign: "left" }}>
                <p style={{ color: ch.enabled ? "#e2e8f0" : "#475569", fontWeight: 700, fontSize: 13, margin: 0 }}>{ch.name}</p>
                <p style={{ color: ch.enabled ? "#a855f7" : "#334155", fontSize: 11, margin: 0 }}>{ch.enabled ? "Enabled" : "Disabled"}</p>
              </div>
              <div style={{
                width: 14, height: 14, borderRadius: "50%", marginLeft: 4,
                background: ch.enabled ? "#a855f7" : "#1e293b",
                border: `2px solid ${ch.enabled ? "#a855f7" : "#334155"}`,
                transition: "all 0.2s",
              }} />
            </button>
          ))}
        </div>

        {/* Trigger */}
        <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
          <button
            onClick={trigger}
            style={{
              background: "linear-gradient(135deg,#a855f7,#ec4899)", border: "none",
              borderRadius: 10, color: "white", fontWeight: 700, padding: "10px 24px", cursor: "pointer", fontSize: 14,
            }}
          >
            🚀 Fire App Event
          </button>
          {notifications.length > 0 && (
            <button
              onClick={clear}
              style={{ background: "#ffffff08", border: "1px solid #ffffff11", borderRadius: 10, color: "#64748b", padding: "10px 16px", cursor: "pointer", fontSize: 13 }}
            >
              Clear
            </button>
          )}
        </div>

        {/* Notifications */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <AnimatePresence>
            {notifications.length === 0 && (
              <p style={{ color: "#334155", fontSize: 13, fontStyle: "italic" }}>Enable channels and fire an event to see notifications</p>
            )}
            {notifications.map((n) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, height: 0 }}
                style={{
                  display: "flex", gap: 12, alignItems: "flex-start",
                  background: "#0f172a", borderRadius: 12, padding: "12px 16px",
                  border: "1px solid #a855f722",
                }}
              >
                <span style={{ fontSize: 20, flexShrink: 0 }}>{n.icon}</span>
                <div>
                  <p style={{ color: "#a855f7", fontSize: 11, fontWeight: 700, margin: "0 0 2px", textTransform: "uppercase", letterSpacing: 0.5 }}>{n.channel}</p>
                  <p style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 13, margin: "0 0 2px" }}>{n.title}</p>
                  <p style={{ color: "#64748b", fontSize: 12, margin: 0 }}>{n.body}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
