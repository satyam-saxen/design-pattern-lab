"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useChatRoom } from "./logic/useChatRoom";
import { useRef, useEffect } from "react";

export default function ChatRoomScene() {
  const { users, joined, messages, input, setInput, toggleJoin, sendMessage } = useChatRoom();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 50% 0%, #0c1a2e 0%, #0a0a14 70%)", padding: "40px 24px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <h1 style={{ color: "white", fontWeight: 800, fontSize: 26, margin: 0 }}>💬 Chat Room</h1>
        <p style={{ color: "#64748b", fontSize: 13, margin: "6px 0 16px" }}>
          Users subscribe to the room channel. Only joined users receive messages.
        </p>
        <div style={{ marginBottom: 20, padding: "8px 14px", background: "#1e293b", borderRadius: 8, fontSize: 12, color: "#94a3b8", borderLeft: "3px solid #22c55e" }}>
          <strong style={{ color: "#86efac" }}>Pattern:</strong> The chat room is the <em>Subject</em>. Each user is an <em>Observer</em> — they only receive messages while subscribed (joined).
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 16 }}>
          {/* User list */}
          <div style={{ background: "#0f172a", borderRadius: 14, padding: 16, border: "1px solid #ffffff11" }}>
            <p style={{ color: "#64748b", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, margin: "0 0 12px" }}>Participants</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => toggleJoin(u.id, u.name)}
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    background: joined.has(u.id) ? `${u.color}18` : "#ffffff05",
                    border: `1px solid ${joined.has(u.id) ? u.color + "55" : "#ffffff11"}`,
                    borderRadius: 8, padding: "7px 10px", cursor: "pointer", width: "100%",
                  }}
                >
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: joined.has(u.id) ? u.color : "#334155", flexShrink: 0 }} />
                  <span style={{ color: joined.has(u.id) ? "#e2e8f0" : "#475569", fontSize: 13, fontWeight: 600 }}>{u.name}</span>
                  <span style={{ marginLeft: "auto", fontSize: 10, color: joined.has(u.id) ? u.color : "#334155" }}>
                    {joined.has(u.id) ? "In" : "Out"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Chat window */}
          <div style={{ display: "flex", flexDirection: "column", background: "#0f172a", borderRadius: 14, border: "1px solid #ffffff11", overflow: "hidden" }}>
            <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 8, minHeight: 300, maxHeight: 360 }}>
              <AnimatePresence initial={false}>
                {messages.map((msg) => {
                  const user = users.find((u) => u.name === msg.user);
                  const isSystem = msg.user === "System";
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{ display: "flex", gap: 8, alignItems: "flex-start" }}
                    >
                      {isSystem ? (
                        <span style={{ color: "#475569", fontSize: 12, fontStyle: "italic", width: "100%", textAlign: "center" }}>{msg.text}</span>
                      ) : (
                        <>
                          <div style={{ width: 28, height: 28, borderRadius: "50%", background: user?.color ?? "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "white", flexShrink: 0 }}>
                            {msg.user[0]}
                          </div>
                          <div>
                            <span style={{ color: user?.color ?? "#a5b4fc", fontSize: 11, fontWeight: 700 }}>{msg.user}</span>
                            <p style={{ color: "#cbd5e1", fontSize: 13, margin: "2px 0 0" }}>{msg.text}</p>
                          </div>
                        </>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {messages.length === 0 && <p style={{ color: "#334155", fontSize: 13, fontStyle: "italic" }}>Join the room and send a message...</p>}
              <div ref={bottomRef} />
            </div>
            <div style={{ borderTop: "1px solid #ffffff11", padding: "10px 12px", display: "flex", gap: 8 }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder={joined.size === 0 ? "Join the room first..." : "Type a message..."}
                disabled={joined.size === 0}
                style={{
                  flex: 1, background: "#1e293b", border: "1px solid #ffffff11", borderRadius: 8,
                  color: "white", padding: "8px 12px", fontSize: 13, outline: "none",
                }}
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={joined.size === 0}
                style={{
                  background: "linear-gradient(135deg,#6366f1,#a855f7)", border: "none",
                  borderRadius: 8, color: "white", fontWeight: 700, padding: "8px 16px", cursor: "pointer", fontSize: 13,
                }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
