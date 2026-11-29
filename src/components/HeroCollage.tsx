import Image from "next/image";

// Three real moments, styled as tilted polaroids, with a couple of "stickers".
const polaroids = [
  {
    src: "/community/sunday-walk-crew.webp",
    alt: "A big group of Oslo Girl Social members smiling together on a Sunday walk",
    caption: "Sunday walk crew",
    className: "left-0 top-6 z-20 w-56 -rotate-[5deg] sm:w-64 lg:w-72",
  },
  {
    src: "/community/yoga-in-the-park.webp",
    alt: "Women stretching together during yoga in the park",
    caption: "Yoga in the park",
    className: "right-0 top-0 z-10 w-40 rotate-[6deg] sm:w-48",
  },
  {
    src: "/community/workshop.webp",
    alt: "Members working side by side at a creative workshop",
    caption: "Workshop night",
    className: "bottom-0 right-6 z-30 w-44 rotate-[-2deg] sm:right-10 sm:w-52",
  },
];

export default function HeroCollage() {
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[440px] sm:h-[440px] sm:max-w-[500px]">
      {polaroids.map((p) => (
        <figure
          key={p.src}
          className={`absolute rounded-sm bg-white p-2 pb-1 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition duration-300 ease-out hover:z-40 hover:rotate-0 hover:scale-[1.04] motion-reduce:transition-none ${p.className}`}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-card">
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(max-width: 640px) 60vw, 300px"
              className="object-cover"
              priority
            />
          </div>
          <figcaption className="py-1.5 text-center font-serif text-sm italic text-muted">
            {p.caption}
          </figcaption>
        </figure>
      ))}

      {/* Stickers */}
      <span className="absolute left-2 top-0 z-30 -rotate-6 rounded-full bg-soft px-3 py-1.5 text-xs font-medium shadow-sm sm:text-sm">
        Come solo ❣️
      </span>
      <span className="absolute -bottom-2 left-6 z-40 rotate-[4deg] rounded-full bg-walk px-3 py-1.5 text-xs font-medium shadow-sm sm:-bottom-3 sm:left-10 sm:text-sm">
        New friends this way →
      </span>

      {/* A little floating heart */}
      <span
        aria-hidden
        className="hero-float absolute right-2 top-1/2 z-40 text-3xl drop-shadow-sm sm:right-0"
      >
        ❣️
      </span>
    </div>
  );
}
