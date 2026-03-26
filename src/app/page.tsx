"use client";
import Link from "next/link";

const examples = [
  { href: "/observer", label: "Basic Pub/Sub", icon: "📡", desc: "Core observer mechanics — add/remove subscribers, trigger events" },
  { href: "/observer/stock-ticker", label: "Stock Ticker", icon: "📈", desc: "Watch specific stocks and get alerted on significant price moves" },
  { href: "/observer/chat-room", label: "Chat Room", icon: "💬", desc: "Users subscribe to a channel and only receive messages while joined" },
  { href: "/observer/weather-station", label: "Weather Station", icon: "🌦️", desc: "A sensor broadcasts readings to all subscribed devices" },
  { href: "/observer/notification-center", label: "Notification Center", icon: "🔔", desc: "App events delivered only through enabled channels (email, push, SMS…)" },
  { href: "/observer/auction", label: "Live Auction", icon: "🔨", desc: "Bidders watch an item and react to price changes in real time" },
];

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 50% 0%, #1e1b4b 0%, #0a0a14 60%)", padding: "60px 24px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h1 style={{ color: "white", fontWeight: 800, fontSize: 36, margin: 0, letterSpacing: -1 }}>🧪 Design Pattern Lab</h1>
          <p style={{ color: "#6366f1", fontSize: 14, marginTop: 8 }}>Interactive examples to make patterns click</p>
        </div>

        <p style={{ color: "#64748b", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>Observer Pattern</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {examples.map(({ href, label, icon, desc }) => (
            <Link
              key={href}
              href={href}
              style={{
                display: "block", textDecoration: "none",
                background: "#0f172a", borderRadius: 16, padding: "20px 22px",
                border: "1.5px solid #6366f122",
                transition: "border-color 0.15s, transform 0.15s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#6366f155"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#6366f122"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
            >
              <span style={{ fontSize: 28 }}>{icon}</span>
              <p style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 15, margin: "10px 0 4px" }}>{label}</p>
              <p style={{ color: "#475569", fontSize: 13, margin: 0, lineHeight: 1.5 }}>{desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
