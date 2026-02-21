export interface NewsItem {
  title: string;
  source: string;
  url: string;
  publishedAt: string;
}

export interface HNStory {
  title: string;
  url: string;
  score: number;
  comments: number;
  by: string;
}

async function fetchJSON<T>(path: string): Promise<T> {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export interface CalendarEvent {
  title: string;
  start: string;
  end: string;
  allDay: boolean;
}

export interface HourForecast {
  hour: number;
  temp: number;
  code: number;
  icon: string;
}

export interface WeatherData {
  current: {
    temp: number;
    feelsLike: number;
    code: number;
    icon: string;
    label: string;
  };
  high: number;
  low: number;
  sunrise: string;
  sunset: string;
  hourly: HourForecast[];
}

export const fetchNews = () => fetchJSON<NewsItem[]>("/api/news");
export const fetchHN = () => fetchJSON<HNStory[]>("/api/hn");
export const fetchCalendar = () => fetchJSON<CalendarEvent[]>("/api/calendar");
export const fetchWeather = () => fetchJSON<WeatherData>("/api/weather");
