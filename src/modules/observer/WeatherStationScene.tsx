"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useWeatherStation } from "./logic/useWeatherStation";

const conditionEmoji: Record<string, string> = { sunny: "☀️", cloudy: "☁️", rainy: "🌧️", stormy: "⛈️" };
const conditionColor: Record<string, string> = { sunny: "#f59e0b", cloudy: "#94a3b8", rainy: "#60a5fa", stormy: "#a855f7" };

export default function WeatherStationScene() {
  const { devices, station, broadcasting, toggleSubscribe, broadcast } = useWeatherStation();

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 50% 0%, #0c1a2e 0%, #0a0a14 70%)", padding: "40px 24px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <h1 style={{ color: "white", fontWeight: 800, fontSize: 26, margin: 0 }}>🌦️ Weather Station</h1>
        <p style={{ color: "#64748b", fontSize: 13, margin: "6px 0 16px" }}>
          A central weather sensor broadcasts readings to all subscribed devices.
        </p>
        <div style={{ marginBottom: 24, padding: "8px 14px", background: "#1e293b", borderRadius: 8, fontSize: 12, color: "#94a3b8", borderLeft: "3px solid #60a5fa" }}>
          <strong style={{ color: "#93c5fd" }}>Pattern:</strong> The weather station is the <em>Subject</em>. Devices are <em>Observers</em> — only subscribed ones update when a reading is broadcast.
        </div>

        {/* Station */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 32 }}>
          <motion.div
            animate={broadcasting ? { scale: [1, 1.15, 1], boxShadow: ["0 0 20px #60a5fa44", "0 0 60px #60a5faaa", "0 0 20px #60a5fa44"] } : {}}
            transition={{ duration: 0.6 }}
            style={{
              width: 110, height: 110, borderRadius: "50%",
              background: station ? `radial-gradient(circle, ${conditionColor[station.condition]}44, #0f172a)` : "radial-gradient(circle, #1e293b, #0f172a)",
              border: `2px solid ${station ? conditionColor[station.condition] + "66" : "#ffffff11"}`,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              fontSize: 32, cursor: "default",
            }}
          >
            {station ? conditionEmoji[station.condition] : "🌡️"}
          </motion.div>

          <AnimatePresence>
            {station && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginTop: 12, display: "flex", gap: 16, fontSize: 13, color: "#94a3b8" }}
              >
                <span>🌡️ {station.temp}°C</span>
                <span>💧 {station.humidity}%</span>
                <span>💨 {station.wind} km/h</span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={broadcast}
            style={{
              marginTop: 16, background: "linear-gradient(135deg,#60a5fa,#6366f1)", border: "none",
              borderRadius: 10, color: "white", fontWeight: 700, padding: "10px 28px", cursor: "pointer", fontSize: 14,
            }}
          >
            📡 Broadcast Reading
          </button>
        </div>

        {/* Devices */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {devices.map((device) => (
            <motion.div
              key={device.id}
              animate={broadcasting && device.subscribed ? { borderColor: ["#60a5fa44", "#60a5faaa", "#60a5fa44"] } : {}}
              transition={{ duration: 0.6 }}
              style={{
                background: "#0f172a", borderRadius: 14, padding: "16px 18px",
                border: `1.5px solid ${device.subscribed ? "#60a5fa44" : "#ffffff11"}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 20 }}>{device.icon}</span>
                <button
                  onClick={() => toggleSubscribe(device.id)}
                  style={{
                    background: device.subscribed ? "#60a5fa22" : "#ffffff08",
                    border: `1px solid ${device.subscribed ? "#60a5fa55" : "#ffffff11"}`,
                    borderRadius: 20, color: device.subscribed ? "#93c5fd" : "#475569",
                    padding: "3px 10px", cursor: "pointer", fontSize: 11, fontWeight: 700,
                  }}
                >
                  {device.subscribed ? "✓ Subscribed" : "Subscribe"}
                </button>
              </div>
              <p style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 14, margin: "0 0 6px" }}>{device.name}</p>
              <AnimatePresence mode="wait">
                {device.lastReading ? (
                  <motion.p key={device.lastReading.temp} initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: "#64748b", fontSize: 12, margin: 0 }}>
                    {conditionEmoji[device.lastReading.condition]} {device.lastReading.temp}°C · {device.lastReading.humidity}% humidity
                  </motion.p>
                ) : (
                  <p style={{ color: "#334155", fontSize: 12, margin: 0, fontStyle: "italic" }}>No data yet</p>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
