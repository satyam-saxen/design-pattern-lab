import { useState, useCallback } from "react";

export type Subscriber = {
  id: string;
  name: string;
};

export type EventPayload = {
  message: string;
  timestamp: number;
};

let counter = 1;

export function useObserver() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [lastPayload, setLastPayload] = useState<EventPayload | null>(null);
  const [isNotifying, setIsNotifying] = useState(false);
  const [disconnectingIds, setDisconnectingIds] = useState<Set<string>>(new Set());

  const addSubscriber = useCallback(() => {
    setSubscribers((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: `Subscriber ${counter++}` },
    ]);
  }, []);

  const removeSubscriber = useCallback((id: string) => {
    // Mark as disconnecting first, then remove after animation
    setDisconnectingIds((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
      setDisconnectingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 900);
  }, []);

  const notifySubscribers = useCallback(() => {
    const payload: EventPayload = {
      message: "Event triggered",
      timestamp: Date.now(),
    };
    setLastPayload(payload);
    setIsNotifying(true);
    setTimeout(() => setIsNotifying(false), 1000);
  }, []);

  return {
    subscribers,
    lastPayload,
    isNotifying,
    disconnectingIds,
    addSubscriber,
    removeSubscriber,
    notifySubscribers,
  };
}
