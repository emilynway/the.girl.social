"use client";

import { useEffect, useRef, useState } from "react";
import type { EventItem } from "@/lib/events";

const SITE = "https://thegirlsocial.com";

/** Minutes Oslo is ahead of UTC at a given moment (60 in winter, 120 in summer). */
function osloOffsetMinutes(utcMs: number) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Oslo",
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(new Date(utcMs));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return Math.round((asUtc - utcMs) / 60_000);
}

/** Oslo wall-clock date + "HH:MM" to a UTC Date. */
function osloToUtc(date: string, time: string) {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  return new Date(guess - osloOffsetMinutes(guess) * 60_000);
}

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const dayStamp = (date: string) => date.replace(/-/g, "");

function nextDay(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
}

/** Start/end in calendar format. Events without a clock time (e.g. "Time TBC") become all-day. */
function timing(e: EventItem) {
  const timed = /^\d{1,2}:\d{2}$/.test(e.start);
  if (!timed) {
    return { allDay: true, start: dayStamp(e.date), end: dayStamp(nextDay(e.date)) };
  }
  const start = osloToUtc(e.date, e.start);
  const end =
    e.end && /^\d{1,2}:\d{2}$/.test(e.end)
      ? osloToUtc(e.date, e.end)
      : new Date(start.getTime() + 2 * 60 * 60 * 1000); // assume 2 hours
  return { allDay: false, start: stamp(start), end: stamp(end) };
}

function details(e: EventItem) {
  const link = e.href ? (e.href.startsWith("http") ? e.href : `${SITE}${e.href}`) : `${SITE}/events`;
  const signUp = e.href ? `Sign up: ${link}` : `More info: ${link}`;
  return `${e.blurb}\n\n${signUp}\n\nOslo Girl Social 💕`;
}

function googleUrl(e: EventItem) {
  const t = timing(e);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${t.start}/${t.end}`,
    details: details(e),
    location: e.where,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const escapeIcs = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

function icsFile(e: EventItem) {
  const t = timing(e);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Oslo Girl Social//Events//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${e.slug}@thegirlsocial.com`,
    `DTSTAMP:${stamp(new Date())}`,
    t.allDay ? `DTSTART;VALUE=DATE:${t.start}` : `DTSTART:${t.start}`,
    t.allDay ? `DTEND;VALUE=DATE:${t.end}` : `DTEND:${t.end}`,
    `SUMMARY:${escapeIcs(e.title)}`,
    `LOCATION:${escapeIcs(e.where)}`,
    `DESCRIPTION:${escapeIcs(details(e))}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

function downloadIcs(e: EventItem) {
  const blob = new Blob([icsFile(e)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.slug}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** "Add to calendar" button with a small menu: Google Calendar, or an .ics file for Apple/Outlook. */
export default function AddToCalendar({ event }: { event: EventItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDown(ev: MouseEvent) {
      if (ref.current && !ref.current.contains(ev.target as Node)) setOpen(false);
    }
    function onKey(ev: KeyboardEvent) {
      if (ev.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item =
    "block w-full rounded-lg px-3 py-2 text-left text-sm transition hover:bg-card focus:outline-none focus-visible:bg-card";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium transition hover:border-foreground/30 hover:bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span aria-hidden>📅</span> Add to calendar
      </button>
      {open && (
        <div
          role="menu"
          className="absolute bottom-full right-0 z-20 mb-2 w-56 rounded-xl border border-border bg-background p-1.5 shadow-lg"
        >
          <a
            role="menuitem"
            href={googleUrl(event)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={item}
          >
            Google Calendar
          </a>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              downloadIcs(event);
              setOpen(false);
            }}
            className={item}
          >
            Apple / Outlook <span className="text-muted">(.ics)</span>
          </button>
        </div>
      )}
    </div>
  );
}
