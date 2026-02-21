import { NextResponse } from "next/server";

interface HourForecast {
  hour: number; // 0-23
  temp: number; // °F
  code: number; // WMO weather code
  icon: string; // emoji
}

interface WeatherData {
  current: {
    temp: number;
    feelsLike: number;
    code: number;
    icon: string;
    label: string;
  };
  high: number;
  low: number;
  sunrise: string; // "6:45 AM"
  sunset: string; // "5:52 PM"
  hourly: HourForecast[];
}

// WMO Weather interpretation codes → label + emoji
function weatherMeta(code: number, isDay: boolean): { label: string; icon: string } {
  if (code === 0) return { label: "Clear", icon: isDay ? "☀️" : "🌙" };
  if (code <= 3) return { label: "Partly cloudy", icon: isDay ? "⛅" : "☁️" };
  if (code <= 48) return { label: "Foggy", icon: "🌫️" };
  if (code <= 57) return { label: "Drizzle", icon: "🌦️" };
  if (code <= 67) return { label: "Rain", icon: "🌧️" };
  if (code <= 77) return { label: "Snow", icon: "❄️" };
  if (code <= 82) return { label: "Showers", icon: "🌧️" };
  if (code <= 86) return { label: "Snow showers", icon: "🌨️" };
  if (code <= 99) return { label: "Thunderstorm", icon: "⛈️" };
  return { label: "Unknown", icon: "🌡️" };
}

function formatSunTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "America/Los_Angeles",
  });
}

// San Francisco coordinates
const LAT = 37.7749;
const LON = -122.4194;

export async function GET() {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
      `&current=temperature_2m,apparent_temperature,weather_code,is_day` +
      `&hourly=temperature_2m,weather_code` +
      `&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset` +
      `&temperature_unit=fahrenheit` +
      `&timezone=America/Los_Angeles` +
      `&forecast_days=2`;

    const res = await fetch(url, { next: { revalidate: 600 } });
    if (!res.ok) throw new Error(`Weather API: ${res.status}`);
    const d = await res.json() as Record<string, unknown>;

    const current = d.current as Record<string, unknown>;
    const hourly = d.hourly as Record<string, unknown[]>;
    const daily = d.daily as Record<string, unknown[]>;

    const isDay = (current.is_day as number) === 1;
    const currentCode = current.weather_code as number;
    const meta = weatherMeta(currentCode, isDay);

    const nowHour = new Date().toLocaleString("en-US", {
      hour: "numeric",
      hour12: false,
      timeZone: "America/Los_Angeles",
    });
    const currentHour = parseInt(nowHour, 10);

    // Build hourly forecast: every 2 hours from now, rolling into next day
    const hours: HourForecast[] = [];
    const temps = hourly.temperature_2m as number[];
    const codes = hourly.weather_code as number[];
    for (let h = currentHour; h < 48 && hours.length < 8; h += 2) {
      const hourOfDay = h % 24;
      const hMeta = weatherMeta(codes[h], hourOfDay >= 6 && hourOfDay < 19);
      hours.push({ hour: h, temp: Math.round(temps[h]), code: codes[h], icon: hMeta.icon });
    }

    const data: WeatherData = {
      current: {
        temp: Math.round(current.temperature_2m as number),
        feelsLike: Math.round(current.apparent_temperature as number),
        code: currentCode,
        icon: meta.icon,
        label: meta.label,
      },
      high: Math.round((daily.temperature_2m_max as number[])[0]),
      low: Math.round((daily.temperature_2m_min as number[])[0]),
      sunrise: formatSunTime((daily.sunrise as string[])[0]),
      sunset: formatSunTime((daily.sunset as string[])[0]),
      hourly: hours,
    };

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(null, { status: 500 });
  }
}
