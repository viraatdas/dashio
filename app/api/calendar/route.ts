import { NextResponse } from "next/server";

interface CalendarEvent {
  title: string;
  start: string; // ISO string
  end: string;
  allDay: boolean;
}

function parseICSDate(val: string): Date {
  // Handle formats: 20260218T140000Z or 20260218 (all-day)
  const clean = val.replace(/[^0-9TZ]/g, "");
  if (clean.length === 8) {
    // All-day: YYYYMMDD
    return new Date(
      `${clean.slice(0, 4)}-${clean.slice(4, 6)}-${clean.slice(6, 8)}T00:00:00`
    );
  }
  // DateTime: YYYYMMDDTHHMMSSZ or YYYYMMDDTHHMMSS
  const y = clean.slice(0, 4);
  const mo = clean.slice(4, 6);
  const d = clean.slice(6, 8);
  const h = clean.slice(9, 11);
  const mi = clean.slice(11, 13);
  const s = clean.slice(13, 15);
  const isUTC = val.endsWith("Z");
  return new Date(`${y}-${mo}-${d}T${h}:${mi}:${s}${isUTC ? "Z" : ""}`);
}

function parseICS(ics: string): CalendarEvent[] {
  const events: CalendarEvent[] = [];
  // Unfold long lines per ICS spec (lines starting with space/tab are continuations)
  const unfolded = ics.replace(/\r?\n[ \t]/g, "");
  const blocks = unfolded.split("BEGIN:VEVENT");

  for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i].split("END:VEVENT")[0];
    const lines = block.split(/\r?\n/);

    let summary = "";
    let dtstart = "";
    let dtend = "";
    let allDay = false;

    for (const line of lines) {
      if (line.startsWith("SUMMARY")) {
        summary = line.substring(line.indexOf(":") + 1).trim();
      } else if (line.startsWith("DTSTART")) {
        const val = line.substring(line.indexOf(":") + 1).trim();
        dtstart = val;
        if (line.includes("VALUE=DATE") || val.length === 8) {
          allDay = true;
        }
      } else if (line.startsWith("DTEND")) {
        dtend = line.substring(line.indexOf(":") + 1).trim();
      }
    }

    if (summary && dtstart) {
      const start = parseICSDate(dtstart);
      const end = dtend ? parseICSDate(dtend) : start;
      events.push({
        title: summary.replace(/\\,/g, ",").replace(/\\;/g, ";").replace(/\\n/g, " "),
        start: start.toISOString(),
        end: end.toISOString(),
        allDay,
      });
    }
  }

  return events;
}

function getTodayEvents(events: CalendarEvent[]): CalendarEvent[] {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayEnd = new Date(todayStart);
  todayEnd.setDate(todayEnd.getDate() + 1);

  return events
    .filter((e) => {
      const start = new Date(e.start);
      const end = new Date(e.end);
      // Event overlaps with today
      return start < todayEnd && end > todayStart;
    })
    .sort((a, b) => {
      // All-day events first, then by start time
      if (a.allDay && !b.allDay) return -1;
      if (!a.allDay && b.allDay) return 1;
      return new Date(a.start).getTime() - new Date(b.start).getTime();
    });
}

function getMockEvents(): CalendarEvent[] {
  const today = new Date();
  const d = today.toISOString().slice(0, 10);
  return [
    { title: "Team standup", start: `${d}T09:30:00`, end: `${d}T09:45:00`, allDay: false },
    { title: "Focus time", start: `${d}T10:00:00`, end: `${d}T12:00:00`, allDay: false },
    { title: "Lunch with Alex", start: `${d}T12:30:00`, end: `${d}T13:30:00`, allDay: false },
    { title: "Design review", start: `${d}T14:00:00`, end: `${d}T15:00:00`, allDay: false },
    { title: "Gym", start: `${d}T17:30:00`, end: `${d}T18:30:00`, allDay: false },
  ];
}

export async function GET() {
  const icsUrls = process.env.GOOGLE_CALENDAR_ICS_URLS;

  if (!icsUrls) {
    return NextResponse.json(getMockEvents());
  }

  try {
    const urls = icsUrls.split(",").map((u) => u.trim()).filter(Boolean);

    const results = await Promise.allSettled(
      urls.map(async (url) => {
        const res = await fetch(url, { next: { revalidate: 300 } });
        if (!res.ok) return [];
        const ics = await res.text();
        return parseICS(ics);
      })
    );

    const allEvents = results.flatMap((r) =>
      r.status === "fulfilled" ? r.value : []
    );

    const today = getTodayEvents(allEvents);
    return NextResponse.json(today);
  } catch {
    return NextResponse.json(getMockEvents());
  }
}
