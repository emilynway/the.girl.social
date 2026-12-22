import type { Metadata } from "next";
import Image from "next/image";
import PartnerOptions from "@/components/PartnerOptions";

export const metadata: Metadata = {
  title: "Partners | The Girl Social",
  description:
    "Sponsor an event, offer your products or host us at your place, and meet the women of Oslo Girl Social.",
};

// Businesses we have already worked with. Swap a name for a logo once a partner sends one.
const partnerGroups = [
  {
    title: "Brands we've worked with",
    names: [
      "Studio13",
      "Smykbar",
      "MATINÉ",
      "Upower Coaching",
      "Spilloteket",
      "Dee Harlow Art",
      "Sigrid's Yoga",
      "Blush Yoga",
      "Dog Friendly Oslo",
      "Contend Her Run Club",
    ],
  },
  {
    title: "Where we meet",
    names: ["Java Espressobar", "Åpent Bakeri", "Hakone", "Hernandez"],
  },
];

export default function PartnersPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <span className="tag">Let&apos;s work together</span>
      <h1 className="mt-4 font-serif text-3xl font-normal tracking-[-0.015em] sm:text-4xl">
        Partner with The Girl Social
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        We bring women in Oslo together for walks, workshops and evenings
        out, and we love doing it with local businesses. There are three
        ways to join in. Pick the one that suits you, or mix them.
      </p>

      <PartnerOptions>
        <div className="mt-16 flex flex-col gap-10 border-y border-border py-10">
          {partnerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
                {group.title}
              </h2>
              <ul className="mt-4 flex flex-wrap items-baseline gap-x-10 gap-y-3">
                {group.names.map((name) => (
                  <li
                    key={name}
                    className="font-serif text-xl tracking-[-0.01em] text-foreground/70 sm:text-2xl"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Image
            src="/community/java-meetup.webp"
            alt="Oslo Girl Social members gathered in the sun outside Java in Oslo"
            width={1500}
            height={1000}
            sizes="(max-width: 1024px) 100vw, 976px"
            className="h-auto w-full rounded-xl"
          />
        </div>
      </PartnerOptions>
    </div>
  );
}
