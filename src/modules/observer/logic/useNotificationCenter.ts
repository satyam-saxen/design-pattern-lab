"use client";
import { useState, useCallback } from "react";

export type NotifChannel = { id: string; name: string; icon: string; enabled: boolean };
export type Notification = { id: string; channel: string; icon: string; title: string; body: string; ts: number };

const CHANNELS: NotifChannel[] = [
  { id: "email", name: "Email", icon: "📧", enabled: false },
  { id: "push", name: "Push", icon: "🔔", enabled: false },
  { id: "sms", name: "SMS", icon: "💬", enabled: false },
  { id: "slack", name: "Slack", icon: "💼", enabled: false },
];

const EVENTS = [
  { title: "New Order #4821", body: "A customer placed an order for $129" },
  { title: "Server Alert", body: "CPU usage exceeded 90% on prod-01" },
  { title: "Payment Received", body: "$49 received from user@example.com" },
  { title: "New Comment", body: "Someone replied to your post" },
  { title: "Deployment Done", body: "v2.4.1 deployed to production" },
];

export function useNotificationCenter() {
  const [channels, setChannels] = useState<NotifChannel[]>(CHANNELS);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const toggleChannel = useCallback((id: string) => {
    setChannels((prev) => prev.map((c) => c.id === id ? { ...c, enabled: !c.enabled } : c));
  }, []);

  const fireEvent = useCallback((channels_: NotifChannel[]) => {
    const event = EVENTS[Math.floor(Math.random() * EVENTS.length)];
    const active = channels_.filter((c) => c.enabled);
    if (active.length === 0) return;
    const newNotifs: Notification[] = active.map((c) => ({
      id: crypto.randomUUID(),
      channel: c.name,
      icon: c.icon,
      title: event.title,
      body: event.body,
      ts: Date.now(),
    }));
    setNotifications((prev) => [...newNotifs, ...prev].slice(0, 12));
  }, []);

  const trigger = useCallback(() => {
    setChannels((current) => { fireEvent(current); return current; });
  }, [fireEvent]);

  const clear = useCallback(() => setNotifications([]), []);

  return { channels, notifications, toggleChannel, trigger, clear };
}
