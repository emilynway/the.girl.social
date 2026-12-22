import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Oslo Girl Social",
  description:
    "Why Emily started Oslo Girl Social: walking, community and an easy way for women to make friends in Oslo.",
};

const pressLinks: { publication: string; title: string; url: string }[] = [
  {
    publication: "NRK",
    title: "Ett skritt foran ensomheten",
    url: "https://www.nrk.no/norge/emily-northway-startet-gaklubb-for-a-utfordre-ensomheten-1.17582171",
  },
  {
    publication: "Utrop",
    title: "Kan søndagstur føre til vennskap?",
    url: "https://www.utrop.no/nyheter/ansikt-i-fokus/373910/",
  },
  {
    publication: "Bendiksen Airways",
    title: "#114 Emily Northway (Emily in Oslo, expat)",
    url: "https://podcasts.apple.com/nl/podcast/114-emily-northway-emily-in-oslo-expat/id1676226538?i=1000724326304&l=en-GB",
  },
  {
    publication: "Business Insider",
    title: "I Moved to Norway for Work. Being an American Has Helped Me Get Ahead.",
    url: "https://www.businessinsider.com/moving-to-norway-business-experience-american-expat-2023-8",
  },
];

// First names only, and only what's already public on the events page.
// Add photos once each lead has said yes.
const leads = [
  { name: "Leena", text: "Moved here from California. Hosts dinners, tastings and treat swaps." },
  { name: "Karine", text: "Leads walks along Akerselva and through Vigeland Park with Ioana." },
  { name: "Ioana", text: "Leads walks along Akerselva and through Vigeland Park with Karine." },
  { name: "Julie", text: "Leads the river walk that ends with coffee at Mathallen." },
];

const moments = [
  {
    src: "/community/park-picnic.webp",
    alt: "Members sitting on blankets in the park, chatting over a picnic with umbrellas beside them",
    caption: "Picnics, whatever the forecast",
  },
  {
    src: "/community/sunny-walk.webp",
    alt: "Members smiling with coffees on a sunny walk, with a French bulldog in front",
    caption: "Sunday walks, dogs welcome",
  },
  {
    src: "/community/snow-walk.webp",
    alt: "Members wrapped up in scarves and hats on a snowy path",
    caption: "And yes, in the snow too",
  },
];

const linkClasses =
  "text-foreground underline decoration-border underline-offset-4 hover:text-accent";

const labelClasses = "text-xs font-medium uppercase tracking-[0.14em] text-muted";

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-5xl px-6 pt-16 sm:pt-20">
        <h1 className="max-w-3xl text-balance font-serif text-4xl font-normal leading-[1.1] tracking-[-0.015em] sm:text-5xl">
          It started with a walk
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          Oslo Girl Social is a community of women building a life in Oslo,
          and making friends along the way.
        </p>
        <Image
          src="/about/hakone-coffee.webp"
          alt="Oslo Girl Social members laughing together with coffees outside Hakone Coffee, with a spaniel sitting in front"
          width={2000}
          height={1241}
          sizes="(max-width: 1024px) 100vw, 976px"
          preload
          className="mt-10 h-auto w-full rounded-xl"
        />

        <div className="mt-10 border-b border-border pb-10">
          <h2 className={labelClasses}>In the news</h2>
          <ul className="mt-4 flex flex-wrap items-baseline gap-x-10 gap-y-3">
            {pressLinks.map((item) => (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.title}
                  className="font-serif text-xl tracking-[-0.01em] underline decoration-border underline-offset-4 transition hover:text-accent sm:text-2xl"
                >
                  {item.publication}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-6 py-16 sm:py-20 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
        <Image
          src="/about/emily-portrait.webp"
          alt="Emily, founder of Oslo Girl Social, resting her chin on her hand and smiling"
          width={1000}
          height={1000}
          sizes="(max-width: 768px) 100vw, 320px"
          className="aspect-square w-full max-w-xs rounded-full object-cover md:max-w-none"
        />
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl font-normal tracking-[-0.015em]">
            Why I started this
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-muted">
            <p>
              I&apos;ve moved a lot in my life, so I know what it&apos;s like
              to land in a new city and build your circle from scratch.
            </p>
            <p>
              When a knee injury took me off my runs, I started walking
              instead, and I felt the difference straight away. I&apos;d also
              learned how much community matters for our wellbeing. So why not
              put the two together? I invited women to walk with me and waited
              to see who would show up.
            </p>
            <p className="font-serif text-3xl tracking-[-0.01em] text-foreground">
              They did.
            </p>
            <p>
              Those walks grew into workshops, yoga and good conversations.
              There are now thousands of active members, and many of them
              organise their own events and put themselves out there. I may
              have started it, but they keep it going.
            </p>
          </div>
          <p className="mt-8 font-serif text-xl italic text-accent">
            See you there. Emily ❣️
          </p>
        </div>
      </section>

      <section
        aria-label="Photos from our meetups"
        className="mx-auto max-w-5xl px-6 pb-16 sm:pb-20"
      >
        {/* Phones swipe sideways, wider screens show all three. */}
        <ul className="-mx-6 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
          {moments.map((photo) => (
            <li key={photo.src} className="w-[75%] shrink-0 snap-start sm:w-auto">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={1200}
                height={1200}
                sizes="(max-width: 640px) 75vw, 310px"
                className="aspect-square w-full rounded-xl object-cover"
              />
              <p className="mt-3 text-sm text-muted">{photo.caption}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 py-16 sm:py-20 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16">
          <div>
            <h2 className="font-serif text-3xl font-normal tracking-[-0.015em]">
              The women you&apos;ll meet
            </h2>
            <p className="mt-4 text-muted">
              Our community leads plan the walks and evenings, and
              they&apos;ll be there to say hello when you arrive.
            </p>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {leads.map((lead) => (
              <li key={lead.name} className="grid gap-1 py-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                <span className="font-serif text-xl">{lead.name}</span>
                <span className="text-sm text-muted">{lead.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2 className="font-serif text-3xl font-normal tracking-[-0.015em]">New here?</h2>
        <dl className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
          <div>
            <dt className="font-medium">Who is it for?</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">
              Women building a life in Oslo, whether you arrived last month or
              years ago.
            </dd>
          </div>
          <div>
            <dt className="font-medium">Can I come alone?</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">
              Yes, most people do. Bring a friend if you like. Either way,
              you&apos;ll leave with a few more.
            </dd>
          </div>
          <div>
            <dt className="font-medium">How do I join the WhatsApp group?</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">
              <a
                href="https://www.instagram.com/oslogirlsocial/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClasses}
              >
                Send us a DM on Instagram
              </a>{" "}
              and we&apos;ll add you.
            </dd>
          </div>
        </dl>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-border pt-10">
          <Link
            href="/events"
            className="rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:bg-foreground/80"
          >
            See what&apos;s coming up
          </Link>
          <Link href="/host" className={`text-sm ${linkClasses}`}>
            Host an event
          </Link>
          <Link href="/partners" className={`text-sm ${linkClasses}`}>
            Partner with us
          </Link>
        </div>
      </section>
    </div>
  );
}
