"use client";
import { useState, useCallback } from "react";

export type Bidder = { id: string; name: string; emoji: string; watching: boolean; lastBid: number | null };
export type BidEvent = { id: string; bidder: string; amount: number; ts: number };

const BIDDERS: Bidder[] = [
  { id: "1", name: "Alex", emoji: "🧑", watching: false, lastBid: null },
  { id: "2", name: "Sam", emoji: "👩", watching: false, lastBid: null },
  { id: "3", name: "Jordan", emoji: "🧔", watching: false, lastBid: null },
  { id: "4", name: "Riley", emoji: "👤", watching: false, lastBid: null },
];

export function useAuction() {
  const [bidders, setBidders] = useState<Bidder[]>(BIDDERS);
  const [currentPrice, setCurrentPrice] = useState(100);
  const [history, setHistory] = useState<BidEvent[]>([]);
  const [item] = useState("🏺 Antique Vase");
  const [sold, setSold] = useState(false);

  const toggleWatch = useCallback((id: string) => {
    setBidders((prev) => prev.map((b) => b.id === id ? { ...b, watching: !b.watching } : b));
  }, []);

  const placeBid = useCallback((bidderId: string) => {
    if (sold) return;
    setBidders((prev) => {
      const bidder = prev.find((b) => b.id === bidderId);
      if (!bidder || !bidder.watching) return prev;
      const amount = currentPrice + Math.round(5 + Math.random() * 20);
      setCurrentPrice(amount);
      setHistory((h) => [{ id: crypto.randomUUID(), bidder: bidder.name, amount, ts: Date.now() }, ...h].slice(0, 10));
      return prev.map((b) => b.id === bidderId ? { ...b, lastBid: amount } : b);
    });
  }, [currentPrice, sold]);

  const sellItem = useCallback(() => setSold(true), []);
  const reset = useCallback(() => {
    setBidders(BIDDERS);
    setCurrentPrice(100);
    setHistory([]);
    setSold(false);
  }, []);

  return { bidders, currentPrice, history, item, sold, toggleWatch, placeBid, sellItem, reset };
}
