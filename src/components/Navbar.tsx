"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const observerLinks = [
  { href: "/observer", label: "Basic Pub/Sub" },
  { href: "/observer/stock-ticker", label: "Stock Ticker" },
  { href: "/observer/chat-room", label: "Chat Room" },
  { href: "/observer/weather-station", label: "Weather Station" },
  { href: "/observer/notification-center", label: "Notifications" },
  { href: "/observer/auction", label: "Live Auction" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isObserver = pathname.startsWith("/observer");

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(10,10,20,0.85)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid #6366f122",
    }}>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 24px", height: 52 }}>
        <Link href="/" style={{ color: "#a5b4fc", fontWeight: 800, fontSize: 16, textDecoration: "none", letterSpacing: -0.5 }}>
          🧪 Design Pattern Lab
        </Link>
        <div style={{ flex: 1 }} />
        {/* Pattern tabs */}
        <button
          onClick={() => setOpen((v) => !v)}
          style={{
            background: isObserver ? "#6366f122" : "transparent",
            border: `1px solid ${isObserver ? "#6366f155" : "#ffffff11"}`,
            borderRadius: 8, color: isObserver ? "#a5b4fc" : "#94a3b8",
            padding: "5px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600,
            display: "flex", alignItems: "center", gap: 6,
          }}
        >
          👁 Observer
          <span style={{ fontSize: 10, opacity: 0.7 }}>{open ? "▲" : "▼"}</span>
        </button>
      </div>

      {/* Sub-nav */}
      {open && (
        <div style={{
          display: "flex", gap: 4, padding: "8px 24px 10px",
          borderTop: "1px solid #6366f111", flexWrap: "wrap",
        }}>
          {observerLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                style={{
                  padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600,
                  textDecoration: "none",
                  background: active ? "linear-gradient(135deg,#6366f1,#a855f7)" : "#ffffff08",
                  color: active ? "white" : "#94a3b8",
                  border: `1px solid ${active ? "transparent" : "#ffffff11"}`,
                  transition: "all 0.15s",
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
