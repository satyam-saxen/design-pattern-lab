"use client";
import { useState, useCallback, useRef } from "react";

export type WeatherReading = { temp: number; humidity: number; wind: number; condition: "sunny" | "cloudy" | "rainy" | "stormy" };
export type Device = { id: string; name: string; icon: string; subscribed: boolean; lastReading: WeatherReading | null };

const CONDITIONS: WeatherReading["condition"][] = ["sunny", "cloudy", "rainy", "stormy"];

const DEVICES: Device[] = [
  { id: "1", name: "Mobile App", icon: "📱", subscribed: false, lastReading: null },
  { id: "2", name: "Smart Display", icon: "🖥️", subscribed: false, lastReading: null },
  { id: "3", name: "Irrigation System", icon: "🌱", subscribed: false, lastReading: null },
  { id: "4", name: "Weather Widget", icon: "🌤️", subscribed: false, lastReading: null },
];

function randomReading(): WeatherReading {
  return {
    temp: Math.round(15 + Math.random() * 25),
    humidity: Math.round(30 + Math.random() * 60),
    wind: Math.round(Math.random() * 40),
    condition: CONDITIONS[Math.floor(Math.random() * CONDITIONS.length)],
  };
}

export function useWeatherStation() {
  const [devices, setDevices] = useState<Device[]>(DEVICES);
  const [station, setStation] = useState<WeatherReading | null>(null);
  const [broadcasting, setBroadcasting] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const toggleSubscribe = useCallback((id: string) => {
    setDevices((prev) => prev.map((d) => d.id === id ? { ...d, subscribed: !d.subscribed } : d));
  }, []);

  const broadcast = useCallback(() => {
    const reading = randomReading();
    setStation(reading);
    setBroadcasting(true);
    setDevices((prev) => prev.map((d) => d.subscribed ? { ...d, lastReading: reading } : d));
    setTimeout(() => setBroadcasting(false), 800);
  }, []);

  const startAuto = useCallback(() => {
    if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; return; }
    intervalRef.current = setInterval(broadcast, 2000);
  }, [broadcast]);

  return { devices, station, broadcasting, toggleSubscribe, broadcast, startAuto, isAuto: !!intervalRef.current };
}
