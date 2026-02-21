"use client";

import { useState, useEffect } from "react";
import FlipUnit from "./FlipUnit";

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}

export default function FlipClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) {
    return (
      <div className="flex items-center gap-2" style={{ height: 120 }}>
        <div className="flex gap-1.5">
          <div className="flip-unit-container" />
          <div className="flip-unit-container" />
        </div>
        <div className="flip-colon">
          <div className="flip-colon-dot" />
          <div className="flip-colon-dot" />
        </div>
        <div className="flex gap-1.5">
          <div className="flip-unit-container" />
          <div className="flip-unit-container" />
        </div>
      </div>
    );
  }

  const hours = pad(time.getHours() % 12 || 12);
  const minutes = pad(time.getMinutes());
  const ampm = time.getHours() >= 12 ? "PM" : "AM";

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1.5">
        <FlipUnit current={hours[0]} />
        <FlipUnit current={hours[1]} />
      </div>

      <div className="flip-colon">
        <div className="flip-colon-dot" />
        <div className="flip-colon-dot" />
      </div>

      <div className="flex gap-1.5">
        <FlipUnit current={minutes[0]} />
        <FlipUnit current={minutes[1]} />
      </div>

      <div className="ml-3 flex flex-col items-start self-center">
        <span className="text-2xl font-bold text-neutral-800 tracking-wide">
          {ampm}
        </span>
      </div>
    </div>
  );
}
