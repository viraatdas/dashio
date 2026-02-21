"use client";

import { useState } from "react";
import Stopwatch from "./Stopwatch";
import Timer from "./Timer";

type Mode = "stopwatch" | "timer";

export default function TimerWidget() {
  const [mode, setMode] = useState<Mode>("stopwatch");

  return (
    <div className="flex flex-col items-center">
      {/* Mode toggle */}
      <div className="flex gap-1 mb-4 bg-neutral-800 rounded-full p-0.5">
        <button
          onClick={() => setMode("stopwatch")}
          className={`px-4 py-1 text-xs font-medium rounded-full transition-colors ${
            mode === "stopwatch"
              ? "bg-neutral-700 text-neutral-100 shadow-sm"
              : "text-neutral-500 hover:text-neutral-300"
          }`}
        >
          Stopwatch
        </button>
        <button
          onClick={() => setMode("timer")}
          className={`px-4 py-1 text-xs font-medium rounded-full transition-colors ${
            mode === "timer"
              ? "bg-neutral-700 text-neutral-100 shadow-sm"
              : "text-neutral-500 hover:text-neutral-300"
          }`}
        >
          Timer
        </button>
      </div>

      {mode === "stopwatch" ? <Stopwatch /> : <Timer />}
    </div>
  );
}
