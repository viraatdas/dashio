"use client";

import { usePolling } from "@/hooks/usePolling";
import { fetchWeather, WeatherData } from "@/lib/api";

function formatHour(h: number): string {
  const hour = h % 24;
  if (hour === 0) return "12a";
  if (hour < 12) return `${hour}a`;
  if (hour === 12) return "12p";
  return `${hour - 12}p`;
}

/* ── Animated weather backgrounds ── */

function ClearDay() {
  return (
    <div className="weather-scene">
      {/* Sun glow */}
      <div className="absolute top-12 right-16 w-32 h-32 rounded-full bg-amber-400/10 blur-3xl animate-pulse-slow" />
      <div className="absolute top-16 right-20 w-20 h-20 rounded-full bg-amber-300/15 blur-2xl animate-pulse-slow" />
      {/* Floating light particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-amber-200/20 animate-float"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.8}s`,
            animationDuration: `${4 + i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
}

function ClearNight() {
  return (
    <div className="weather-scene">
      {/* Moon glow */}
      <div className="absolute top-10 right-14 w-24 h-24 rounded-full bg-blue-300/8 blur-3xl animate-pulse-slow" />
      {/* Stars */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-0.5 h-0.5 rounded-full bg-white/20 animate-twinkle"
          style={{
            left: `${5 + i * 8}%`,
            top: `${8 + ((i * 7) % 40)}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${2 + (i % 3)}s`,
          }}
        />
      ))}
    </div>
  );
}

function Cloudy() {
  return (
    <div className="weather-scene">
      {/* Drifting clouds */}
      <div className="absolute top-8 -left-20 w-64 h-16 rounded-full bg-white/[0.03] blur-2xl animate-drift" />
      <div
        className="absolute top-24 -left-32 w-80 h-20 rounded-full bg-white/[0.025] blur-2xl animate-drift"
        style={{ animationDelay: "3s", animationDuration: "25s" }}
      />
      <div
        className="absolute top-16 -left-16 w-48 h-12 rounded-full bg-white/[0.02] blur-2xl animate-drift"
        style={{ animationDelay: "8s", animationDuration: "30s" }}
      />
    </div>
  );
}

function Rainy() {
  return (
    <div className="weather-scene">
      {/* Rain streaks */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-px bg-gradient-to-b from-transparent via-blue-400/15 to-transparent animate-rain"
          style={{
            left: `${(i * 5) % 100}%`,
            height: `${30 + (i % 4) * 10}px`,
            animationDelay: `${(i * 0.15) % 2}s`,
            animationDuration: `${0.8 + (i % 3) * 0.2}s`,
          }}
        />
      ))}
      {/* Cloud layer */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white/[0.02] to-transparent" />
    </div>
  );
}

function Foggy() {
  return (
    <div className="weather-scene">
      {/* Fog layers */}
      <div className="absolute top-1/4 -left-20 w-[120%] h-32 bg-white/[0.03] blur-3xl animate-drift-slow" />
      <div
        className="absolute top-1/2 -left-32 w-[130%] h-24 bg-white/[0.025] blur-3xl animate-drift-slow"
        style={{ animationDelay: "5s", animationDirection: "reverse" }}
      />
      <div
        className="absolute top-3/4 -left-16 w-[110%] h-28 bg-white/[0.02] blur-3xl animate-drift-slow"
        style={{ animationDelay: "10s" }}
      />
    </div>
  );
}

function Snowy() {
  return (
    <div className="weather-scene">
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-white/10 animate-snow"
          style={{
            left: `${(i * 7) % 100}%`,
            animationDelay: `${i * 0.3}s`,
            animationDuration: `${3 + (i % 3)}s`,
          }}
        />
      ))}
    </div>
  );
}

function Stormy() {
  return (
    <div className="weather-scene">
      {/* Rain */}
      {[...Array(25)].map((_, i) => (
        <div
          key={i}
          className="absolute w-px bg-gradient-to-b from-transparent via-blue-300/20 to-transparent animate-rain"
          style={{
            left: `${(i * 4) % 100}%`,
            height: `${40 + (i % 3) * 15}px`,
            animationDelay: `${(i * 0.1) % 1.5}s`,
            animationDuration: `${0.6 + (i % 2) * 0.15}s`,
          }}
        />
      ))}
      {/* Lightning flash */}
      <div className="absolute inset-0 bg-white/[0.02] animate-lightning" />
    </div>
  );
}

function getWeatherScene(code: number, isDay: boolean) {
  if (code === 0) return isDay ? <ClearDay /> : <ClearNight />;
  if (code <= 3) return <Cloudy />;
  if (code <= 48) return <Foggy />;
  if (code <= 67) return <Rainy />;
  if (code <= 77) return <Snowy />;
  if (code <= 82) return <Rainy />;
  if (code <= 86) return <Snowy />;
  if (code <= 99) return <Stormy />;
  return <ClearDay />;
}

/* ── Main component ── */

export default function WeatherScene() {
  const { data } = usePolling<WeatherData>(fetchWeather, 10 * 60 * 1000);

  if (!data) return null;

  const isDay = data.current.code === 0
    ? data.current.icon === "☀️"
    : true; // approximate from icon

  return (
    <>
      {/* Animated background */}
      {getWeatherScene(data.current.code, isDay)}

      {/* Weather info bar at bottom */}
      <div className="absolute bottom-16 left-0 right-0 flex flex-col items-center gap-6 z-10">
        {/* Current weather */}
        <div className="flex items-center justify-center gap-5">
          <span className="text-6xl">{data.current.icon}</span>
          <span className="text-5xl font-light text-neutral-200 tabular-nums">
            {data.current.temp}°
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-lg text-neutral-400">
              {data.current.label}
            </span>
            <span className="text-sm text-neutral-600">
              H:{data.high}° L:{data.low}°
            </span>
          </div>
        </div>

        {/* Hourly strip */}
        <div className="flex items-end justify-center gap-8">
          {data.hourly.slice(0, 8).map((h) => (
            <div key={h.hour} className="flex flex-col items-center gap-2">
              <span className="text-base text-neutral-400 tabular-nums">{h.temp}°</span>
              <span className="text-2xl">{h.icon}</span>
              <span className="text-sm text-neutral-600 tabular-nums">{formatHour(h.hour)}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
