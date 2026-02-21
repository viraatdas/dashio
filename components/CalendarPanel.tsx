"use client";

import { usePolling } from "@/hooks/usePolling";
import { fetchCalendar, CalendarEvent } from "@/lib/api";

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function isNowBetween(start: string, end: string): boolean {
  const now = Date.now();
  return now >= new Date(start).getTime() && now < new Date(end).getTime();
}

function isPast(end: string): boolean {
  return Date.now() >= new Date(end).getTime();
}

export default function CalendarPanel() {
  const { data, loading } = usePolling<CalendarEvent[]>(fetchCalendar, 5 * 60 * 1000);

  if (loading && !data) {
    return (
      <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-5 backdrop-blur-sm">
        <div className="animate-pulse space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-10 bg-white/[0.04] rounded-lg w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-5 backdrop-blur-sm">
        <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500 mb-4">
          Today
        </h2>
        <p className="text-sm text-neutral-600">Nothing on the schedule</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-5 backdrop-blur-sm relative overflow-hidden">
      <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500 mb-4">
        Today
      </h2>

      <div className="space-y-1 max-h-[60vh] overflow-hidden relative">
        <ul className="space-y-1">
          {data.map((event, i) => {
            const current = !event.allDay && isNowBetween(event.start, event.end);
            const past = !event.allDay && isPast(event.end);

            return (
              <li
                key={i}
                className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-all ${
                  current ? "bg-white/[0.06]" : ""
                } ${past ? "opacity-30" : ""}`}
              >
                {/* Timeline indicator */}
                <div className="mt-1.5 flex-shrink-0">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      current
                        ? "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.5)]"
                        : past
                          ? "bg-neutral-700"
                          : "bg-neutral-500"
                    }`}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[13px] leading-tight ${
                      current
                        ? "text-neutral-100 font-medium"
                        : "text-neutral-400"
                    }`}
                  >
                    {event.title}
                  </p>
                  <p className="text-[11px] text-neutral-600 mt-0.5">
                    {event.allDay
                      ? "All day"
                      : `${formatTime(event.start)} – ${formatTime(event.end)}`}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Fade out at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
