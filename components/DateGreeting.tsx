"use client";

import { useState, useEffect } from "react";

function getGreeting(hour: number): string {
  if (hour < 6) return "Good night";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function DateGreeting() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="text-center">
      <p className="text-2xl font-light text-neutral-400 tracking-wide">
        {getGreeting(now.getHours())}
      </p>
      <p className="text-lg text-neutral-500 mt-1">{formatDate(now)}</p>
    </div>
  );
}
