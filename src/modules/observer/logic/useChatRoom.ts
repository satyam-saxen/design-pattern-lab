"use client";
import { useState, useCallback } from "react";

export type Message = { id: string; user: string; text: string; ts: number };
export type RoomUser = { id: string; name: string; color: string; joined: boolean };

const COLORS = ["#6366f1", "#a855f7", "#ec4899", "#22c55e", "#f59e0b"];
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];

export function useChatRoom() {
  const [users] = useState<RoomUser[]>(
    NAMES.map((name, i) => ({ id: String(i), name, color: COLORS[i], joined: false }))
  );
  const [joined, setJoined] = useState<Set<string>>(new Set());
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const toggleJoin = useCallback((id: string, name: string) => {
    setJoined((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setMessages((m) => [...m, { id: crypto.randomUUID(), user: "System", text: `${name} left the room`, ts: Date.now() }]);
      } else {
        next.add(id);
        setMessages((m) => [...m, { id: crypto.randomUUID(), user: "System", text: `${name} joined the room`, ts: Date.now() }]);
      }
      return next;
    });
  }, []);

  const sendMessage = useCallback((text: string) => {
    if (!text.trim() || joined.size === 0) return;
    const sender = users.find((u) => joined.has(u.id));
    if (!sender) return;
    setMessages((m) => [...m, { id: crypto.randomUUID(), user: sender.name, text, ts: Date.now() }].slice(-30));
    setInput("");
  }, [joined, users]);

  return { users, joined, messages, input, setInput, toggleJoin, sendMessage };
}
