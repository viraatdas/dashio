"use client";

import { useState, useRef, useCallback, useEffect } from "react";

const PRESETS = [
  { label: "5m", seconds: 5 * 60 },
  { label: "10m", seconds: 10 * 60 },
  { label: "15m", seconds: 15 * 60 },
  { label: "25m", seconds: 25 * 60 },
];

function formatTime(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function Timer() {
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const targetRef = useRef(0);

  const tick = useCallback(() => {
    const left = Math.max(0, Math.ceil((targetRef.current - Date.now()) / 1000));
    setRemaining(left);
    if (left <= 0) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setRunning(false);
      setFinished(true);
    }
  }, []);

  const startPreset = useCallback(
    (seconds: number) => {
      targetRef.current = Date.now() + seconds * 1000;
      setRemaining(seconds);
      setFinished(false);
      setRunning(true);
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(tick, 200);
    },
    [tick]
  );

  const stop = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRunning(false);
  }, []);

  const resume = useCallback(() => {
    targetRef.current = Date.now() + remaining * 1000;
    setRunning(true);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(tick, 200);
  }, [remaining, tick]);

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRemaining(0);
    setRunning(false);
    setFinished(false);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Preset selection
  if (remaining === 0 && !running && !finished) {
    return (
      <div className="flex flex-col items-center">
        <div className="text-3xl font-mono font-light text-neutral-600 tabular-nums tracking-wider">
          00:00
        </div>
        <div className="flex gap-2 mt-3">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => startPreset(p.seconds)}
              className="px-3 py-1.5 text-xs font-medium rounded-full bg-neutral-800 text-neutral-300 hover:bg-neutral-700 transition-colors"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div
        className={`text-3xl font-mono font-light tabular-nums tracking-wider ${
          finished ? "text-red-400" : "text-neutral-200"
        }`}
      >
        {finished ? "Done!" : formatTime(remaining)}
      </div>
      <div className="flex gap-3 mt-3">
        {running ? (
          <button
            onClick={stop}
            className="px-4 py-1.5 text-xs font-medium rounded-full bg-neutral-800 text-neutral-300 hover:bg-neutral-700 transition-colors"
          >
            Pause
          </button>
        ) : !finished ? (
          <button
            onClick={resume}
            className="px-4 py-1.5 text-xs font-medium rounded-full bg-neutral-800 text-neutral-300 hover:bg-neutral-700 transition-colors"
          >
            Resume
          </button>
        ) : null}
        <button
          onClick={reset}
          className="px-4 py-1.5 text-xs font-medium rounded-full bg-neutral-800 text-neutral-500 hover:bg-neutral-700 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
