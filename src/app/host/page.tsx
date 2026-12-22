import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HostForm from "@/components/HostForm";

export const metadata: Metadata = {
  title: "Host an event | Oslo Girl Social",
  description:
    "Have an idea for a walk, meetup or workshop in Oslo? Host it with Oslo Girl Social. You bring the idea, we help you find the people.",
};

const ideas = [
  {
    title: "A walk",
    text: "Pick a route and a meeting point. Karine, Ioana, Emma and Julie have led walks along Akerselva, around Sognsvann and through Vigeland Park.",
  },
  {
    title: "A casual meetup",
    text: "Board games, a dinner, a craft night. Leena got everyone together to swap their favourite holiday treats.",
  },
  {
    title: "A workshop or class",
    text: "Teach something you love. Uliana ran a vision board evening, and Melissa introduced us to tarot.",
  },
];

const steps = [
  {
    title: "Send us your idea",
    text: "It doesn't have to be finished. A rough plan is enough to start with.",
  },
  {
    title: "We plan it together",
    text: "We'll help you settle on a date, a place, how many can come and whether it should cost anything.",
  },
  {
    title: "We spread the word",
    text: "Your event goes on our calendar and we share it with the community. You get to welcome everyone on the day.",
  },
];

const questions = [
  {
    q: "Do I need to have hosted before?",
    a: "No. Most of our events are organised by members, and everyone had a first one.",
  },
  {
    q: "Can I charge for it?",
    a: "Yes, if there are costs to cover or you're running a workshop. We agree on the price with you before anything is announced.",
  },
  {
    q: "What if I don't have a place?",
    a: "Tell us anyway. We know cafés, bars and studios around Oslo and can help you look.",
  },
];

const labelClasses = "text-xs font-medium uppercase tracking-[0.14em] text-muted";

export default function HostPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-16 sm:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] sm:gap-16 sm:py-20">
        <div>
          <h1 className="text-balance font-serif text-4xl font-normal leading-[1.1] tracking-[-0.015em] sm:text-5xl">
            Host something with us
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Got a favourite walk, a skill to share or a dinner you wish
            someone would organise? Bring the idea, and we&apos;ll help you
            find the people.
          </p>
          <a
            href="#your-idea"
            className="mt-8 inline-block rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:bg-foreground/80"
          >
            Share your idea
          </a>
        </div>
        <Image
          src="/community/workshop.webp"
          alt="Members painting side by side at a workshop in a bright café"
          width={720}
          height={1280}
          sizes="(max-width: 640px) 100vw, 320px"
          preload
          className="aspect-square w-full rounded-xl object-cover object-[50%_80%] sm:aspect-[4/5]"
        />
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className={labelClasses}>What you could host</h2>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {ideas.map((idea) => (
            <li key={idea.title} className="grid gap-2 py-6 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-8">
              <h3 className="font-serif text-2xl tracking-[-0.01em]">{idea.title}</h3>
              <p className="max-w-xl text-muted">{idea.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Have a venue, studio or brand?{" "}
          <Link
            href="/partners"
            className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
          >
            Partner with us instead
          </Link>
          .
        </p>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <h2 className="font-serif text-3xl font-normal tracking-[-0.015em]">How it works</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-10">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span aria-hidden className="font-serif text-2xl text-accent">
                  {i + 1}
                </span>
                <h3 className="mt-2 font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-14 px-6 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="order-last lg:order-first">
          <h2 className={labelClasses}>Good to know</h2>
          <dl className="mt-6 flex flex-col gap-6">
            {questions.map((item) => (
              <div key={item.q}>
                <dt className="font-medium">{item.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div id="your-idea" className="scroll-mt-8">
          <h2 className="mb-6 font-serif text-3xl font-normal tracking-[-0.015em]">
            Tell us your idea
          </h2>
          <HostForm connected={Boolean(process.env.HUBSPOT_HOST_FORM_ID)} />
        </div>
      </section>
    </div>
  );
}
