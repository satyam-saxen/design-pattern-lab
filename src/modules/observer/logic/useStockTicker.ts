"use client";
import { useState, useCallback, useRef } from "react";

export type Stock = { symbol: string; price: number; change: number; watching: boolean };

const INITIAL: Stock[] = [
  { symbol: "AAPL", price: 182.5, change: 0, watching: false },
  { symbol: "GOOGL", price: 141.2, change: 0, watching: false },
  { symbol: "TSLA", price: 248.7, change: 0, watching: false },
  { symbol: "MSFT", price: 415.3, change: 0, watching: false },
];

export type Alert = { id: string; symbol: string; message: string; type: "up" | "down" };

export function useStockTicker() {
  const [stocks, setStocks] = useState<Stock[]>(INITIAL);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [ticking, setTicking] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const toggleWatch = useCallback((symbol: string) => {
    setStocks((prev) => prev.map((s) => s.symbol === symbol ? { ...s, watching: !s.watching } : s));
  }, []);

  const tick = useCallback(() => {
    setStocks((prev) => {
      const next = prev.map((s) => {
        const delta = (Math.random() - 0.48) * 6;
        return { ...s, price: Math.max(1, +(s.price + delta).toFixed(2)), change: +delta.toFixed(2) };
      });
      // Notify watchers
      const newAlerts: Alert[] = next
        .filter((s) => s.watching && Math.abs(s.change) > 2)
        .map((s) => ({
          id: crypto.randomUUID(),
          symbol: s.symbol,
          message: `${s.symbol} ${s.change > 0 ? "▲" : "▼"} $${Math.abs(s.change).toFixed(2)}`,
          type: s.change > 0 ? "up" : "down",
        }));
      if (newAlerts.length) setAlerts((a) => [...newAlerts, ...a].slice(0, 8));
      return next;
    });
  }, []);

  const startStop = useCallback(() => {
    if (ticking) {
      clearInterval(intervalRef.current!);
      intervalRef.current = null;
      setTicking(false);
    } else {
      intervalRef.current = setInterval(tick, 1200);
      setTicking(true);
    }
  }, [ticking, tick]);

  return { stocks, alerts, ticking, toggleWatch, startStop };
}
