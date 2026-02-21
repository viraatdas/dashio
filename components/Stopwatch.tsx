"use client";

import { useState, useRef, useCallback } from "react";

function formatTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const cs = Math.floor((ms % 1000) / 10);

  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef(0);

  const start = useCallback(() => {
    startRef.current = Date.now() - elapsed;
    intervalRef.current = setInterval(() => {
      setElapsed(Date.now() - startRef.current);
    }, 31);
    setRunning(true);
  }, [elapsed]);

  const stop = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRunning(false);
  }, []);

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setElapsed(0);
    setRunning(false);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="text-3xl font-mono font-light text-neutral-200 tabular-nums tracking-wider">
        {formatTime(elapsed)}
      </div>
      <div className="flex gap-3 mt-3">
        {!running ? (
          <button
            onClick={start}
            className="px-4 py-1.5 text-xs font-medium rounded-full bg-neutral-800 text-neutral-300 hover:bg-neutral-700 transition-colors"
          >
            {elapsed > 0 ? "Resume" : "Start"}
          </button>
        ) : (
          <button
            onClick={stop}
            className="px-4 py-1.5 text-xs font-medium rounded-full bg-neutral-800 text-neutral-300 hover:bg-neutral-700 transition-colors"
          >
            Stop
          </button>
        )}
        {elapsed > 0 && !running && (
          <button
            onClick={reset}
            className="px-4 py-1.5 text-xs font-medium rounded-full bg-neutral-800 text-neutral-500 hover:bg-neutral-700 transition-colors"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
