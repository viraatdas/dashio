"use client";

import { usePolling } from "@/hooks/usePolling";
import { fetchCalendar, CalendarEvent } from "@/lib/api";

export default function CalendarHint() {
  const { data } = usePolling<CalendarEvent[]>(fetchCalendar, 5 * 60 * 1000);

  if (!data || data.length === 0) return null;

  const n = data.length;
  return (
    <p className="text-[11px] text-neutral-600 tracking-wide">
      {n} event{n !== 1 ? "s" : ""} today
    </p>
  );
}
