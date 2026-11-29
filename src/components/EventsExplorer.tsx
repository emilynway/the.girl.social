"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import AddToCalendar from "@/components/AddToCalendar";
import EventsCalendar from "@/components/EventsCalendar";
import MaybeLink, { JustShowUpCue, SignUpCue } from "@/components/MaybeLink";
import NewsletterForm from "@/components/NewsletterForm";
import { isWalk, type EventItem } from "@/lib/events";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

function toUtc(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function formatDate(date: string) {
  return dateFormat.format(new Date(toUtc(date)));
}

/** "Today", "Tomorrow", "In 5 days" for the next two weeks, nothing after that. */
function countdown(date: string, today: string) {
  const days = Math.round((toUtc(date) - toUtc(today)) / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days > 1 && days < 14) return `In ${days} days`;
  return null;
}


const weekdayShort = new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "UTC" });
const monthShort = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });

/** Ticket-style date stub that overlaps the bottom of the cover. */
function TicketDate({ date }: { date: string }) {
  const d = new Date(toUtc(date));
  return (
    <div
      aria-hidden
      className="absolute -top-8 right-5 w-14 overflow-hidden rounded-xl border border-border bg-background text-center shadow-md"
    >
      <span className="block bg-accent py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-background">
        {monthShort.format(d)}
      </span>
      <span className="block pt-1 font-serif text-2xl leading-none">{d.getUTCDate()}</span>
      <span className="block pb-1.5 pt-0.5 text-[10px] uppercase tracking-[0.14em] text-muted">
        {weekdayShort.format(d)}
      </span>
    </div>
  );
}

/** Photo banner, or a soft coloured banner when the event has no photo yet. */
function EventCover({ event }: { event: EventItem }) {
  const walk = isWalk(event);
  return (
    <div className="relative aspect-[16/6] overflow-hidden">
      {event.image ? (
        <Image
          src={event.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 460px, 100vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${
            walk ? "from-walk via-walk/70 to-background" : "from-soft via-soft/70 to-background"
          }`}
        >
          <span className="text-5xl transition duration-500 group-hover:scale-110" aria-hidden>
            {walk ? "🌿" : "✨"}
          </span>
        </div>
      )}
    </div>
  );
}

const avatarTones = ["bg-soft", "bg-walk"];

/** Warm host line: round avatar (photo if we have one, otherwise an initial), who will greet you, and their role. */
function HostLine({ host }: { host: { name: string; role?: string; photo?: string } }) {
  const tone = avatarTones[host.name.length % avatarTones.length];
  return (
    <div className="mt-2 flex items-center gap-2.5">
      {host.photo ? (
        <Image
          src={host.photo}
          alt=""
          width={32}
          height={32}
          className="h-8 w-8 shrink-0 rounded-full object-cover ring-2 ring-background"
        />
      ) : (
        <span
          aria-hidden
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-serif text-base ring-2 ring-background ${tone}`}
        >
          {host.name.charAt(0)}
        </span>
      )}
      <span className="min-w-0 leading-tight">
        <span className="block text-sm">
          <span className="font-medium">{host.name}</span> can&apos;t wait to welcome you{" "}
          <span aria-hidden>💕</span>
        </span>
        {host.role && <span className="block truncate text-xs text-muted">{host.role}</span>}
      </span>
    </div>
  );
}

/**
 * Upcoming event cards on the left, calendar on the right. Hovering (or
 * keyboard-focusing) a card lights the event up in the calendar, and the other
 * way round. On small screens the two stack, cards first.
 */
export default function EventsExplorer({
  upcoming,
  all,
  today,
}: {
  upcoming: EventItem[];
  all: EventItem[];
  today: string;
}) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  // Where the highlight came from, so we only auto-scroll the list for calendar hovers.
  const [source, setSource] = useState<"list" | "calendar" | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const cardRefs = useRef(new Map<string, HTMLLIElement>());
  const [atEnd, setAtEnd] = useState(false);

  function activate(slug: string | null, from: "list" | "calendar") {
    setActiveSlug(slug);
    setSource(slug ? from : null);
  }

  // Bring the matching card into view inside the list when an event is hovered in the calendar.
  useEffect(() => {
    if (source !== "calendar" || !activeSlug) return;
    const list = listRef.current;
    const card = cardRefs.current.get(activeSlug);
    if (!list || !card || list.scrollHeight <= list.clientHeight) return;
    const top = card.offsetTop - list.offsetTop;
    const bottom = top + card.offsetHeight;
    if (top < list.scrollTop || bottom > list.scrollTop + list.clientHeight) {
      list.scrollTo({ top: top - 8, behavior: "smooth" });
    }
  }, [activeSlug, source]);

  function onListScroll() {
    const list = listRef.current;
    if (!list) return;
    setAtEnd(list.scrollTop + list.clientHeight >= list.scrollHeight - 4);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
      <section aria-labelledby="coming-up" className="min-w-0">
        <div className="flex items-baseline justify-between gap-3">
          <h2
            id="coming-up"
            className="text-xs font-medium uppercase tracking-[0.14em] text-muted"
          >
            Coming up
          </h2>
          {upcoming.length > 0 && (
            <span className="text-xs text-muted">
              {upcoming.length} {upcoming.length === 1 ? "event" : "events"}
            </span>
          )}
        </div>

        {upcoming.length > 0 ? (
          <div className="relative mt-4">
            <ul
              ref={listRef}
              onScroll={onListScroll}
              className="flex flex-col gap-4 lg:max-h-[46rem] lg:overflow-y-auto lg:overscroll-contain lg:pr-2 lg:pb-8 [scrollbar-width:thin]"
            >
              {upcoming.map((e, i) => {
                const isActive = e.slug === activeSlug;
                const soon = countdown(e.date, today);
                return (
                  <li
                    key={e.slug}
                    ref={(el) => {
                      if (el) cardRefs.current.set(e.slug, el);
                      else cardRefs.current.delete(e.slug);
                    }}
                  >
                    <div
                      onMouseEnter={() => activate(e.slug, "list")}
                      onMouseLeave={() => activate(null, "list")}
                      onFocus={() => activate(e.slug, "list")}
                      onBlur={() => activate(null, "list")}
                      className={`group overflow-hidden rounded-2xl border bg-background transition duration-200 ${
                        isActive
                          ? "border-foreground/30 shadow-lg lg:-translate-y-0.5"
                          : "border-border hover:shadow-md"
                      }`}
                    >
                      <MaybeLink
                        href={e.href}
                        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                      >
                        <EventCover event={e} />

                        <div className="relative px-5 pb-2 pt-3">
                          <TicketDate date={e.date} />

                          <div className="flex flex-wrap items-center gap-2 pr-16">
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                isWalk(e) ? "bg-walk" : "bg-soft"
                              }`}
                            >
                              {isWalk(e) ? "Walk" : "Event"}
                            </span>
                            {i === 0 && (
                              <span className="inline-block rounded-full bg-foreground px-2.5 py-0.5 text-xs font-medium text-background">
                                Next up
                              </span>
                            )}
                            {soon && (
                              <span className="text-xs font-medium text-accent">{soon}</span>
                            )}
                          </div>

                          <p className="mt-2 pr-16 font-serif text-xl leading-snug tracking-[-0.01em]">
                            {e.title}
                          </p>
                          <p className="mt-1 text-sm text-accent">
                            <span className="sr-only">{formatDate(e.date)}, </span>
                            {e.start}
                            {e.end ? `–${e.end}` : ""}
                          </p>

                          {e.host && <HostLine host={e.host} />}

                          <p className="mt-2 line-clamp-2 text-sm text-muted">{e.blurb}</p>
                          <p className="mt-2 text-xs text-muted">
                            {e.price ? `${e.where} · ${e.price}` : e.where}
                          </p>
                        </div>
                      </MaybeLink>

                      <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-2">
                        {e.href ? (
                          <MaybeLink
                            href={e.href}
                            className="inline-flex items-center gap-1 text-sm text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <SignUpCue />
                            <span
                              aria-hidden
                              className="transition-transform duration-200 group-hover:translate-x-0.5"
                            >
                              →
                            </span>
                          </MaybeLink>
                        ) : isWalk(e) ? (
                          <JustShowUpCue className="text-sm text-accent" />
                        ) : (
                          <span />
                        )}
                        <AddToCalendar event={e} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            {/* Soft fade so it is obvious the list scrolls on desktop. */}
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 bottom-0 hidden h-16 bg-gradient-to-t from-background to-transparent transition-opacity duration-200 lg:block ${
                atEnd ? "opacity-0" : "opacity-100"
              }`}
            />
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-border bg-card p-6 sm:p-8">
            <p className="font-serif text-xl tracking-[-0.01em]">
              Nothing is booked right now.
            </p>
            <p className="mt-2 max-w-xl text-sm text-muted">
              The next date is on its way. Join the list and you will hear about
              it first, or follow along on Instagram.
            </p>
            <div className="mt-6 max-w-md">
              <NewsletterForm />
            </div>
          </div>
        )}
      </section>

      <section aria-label="Calendar" className="min-w-0 lg:sticky lg:top-6 lg:self-start">
        <EventsCalendar
          events={all}
          today={today}
          activeSlug={activeSlug}
          onActivate={(slug) => activate(slug, "calendar")}
        />
        <p className="mt-4 hidden text-xs text-muted lg:block">
          Tip: hover an event to find it in the calendar.
        </p>
      </section>
    </div>
  );
}
