"use client";

import { useEffect, useRef, useState } from "react";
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
                    <MaybeLink
                      href={e.href}
                      onMouseEnter={() => activate(e.slug, "list")}
                      onMouseLeave={() => activate(null, "list")}
                      onFocus={() => activate(e.slug, "list")}
                      onBlur={() => activate(null, "list")}
                      className={`group block rounded-xl border border-l-4 p-5 transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-6 ${
                        isWalk(e) ? "border-l-walk" : "border-l-soft"
                      } ${
                        isActive
                          ? `border-foreground/30 shadow-md lg:-translate-y-0.5 ${isWalk(e) ? "bg-walk/30" : "bg-soft/30"}`
                          : "border-border bg-background"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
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
                          <span className="ml-auto text-xs font-medium text-accent">
                            {soon}
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-sm text-accent">
                        {formatDate(e.date)} · {e.start}
                        {e.end ? `–${e.end}` : ""}
                      </p>
                      <p className="mt-2 font-serif text-xl tracking-[-0.01em]">
                        {e.title}
                      </p>
                      <p className="mt-2 text-sm text-muted">{e.blurb}</p>
                      <p className="mt-4 text-xs text-muted">
                        {e.price ? `${e.where} · ${e.price}` : e.where}
                      </p>
                      {e.href ? (
                        <span className="mt-4 inline-flex items-center gap-1 text-sm text-accent">
                          <SignUpCue />
                          <span
                            aria-hidden
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </span>
                      ) : (
                        isWalk(e) && (
                          <JustShowUpCue className="mt-4 inline-block text-sm text-accent" />
                        )
                      )}
                    </MaybeLink>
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
