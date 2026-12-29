export type EventItem = {
  slug: string;
  title: string;
  /** Local Oslo date, YYYY-MM-DD */
  date: string;
  /** Local Oslo time, e.g. "14:00" */
  start: string;
  end?: string;
  /** Short place name; exact address stays on the event page where needed */
  where: string;
  /** Leave out when there is no price to show */
  price?: string;
  blurb: string;
  /** Event page on this site, or an external ticket link. Leave out if there is no page. */
  href?: string;
  /** Text for the card's link, e.g. "Join the WhatsApp group". Defaults to "Sign up". */
  linkLabel?: string;
  /** "walk" or "event". Leave out and it is worked out from the title (anything with "walk" in it is a walk). */
  kind?: "walk" | "event";
  /** Show the whole description on the card instead of cutting it off after two lines. */
  fullText?: boolean;
  /** Cover photo for the card, e.g. "/events/covers/my-event.jpg". Leave out to use the default community photo. */
  image?: string;
  /**
   * Who is hosting. Two ways to show it on the card, so neighbouring cards don't all read the same:
   * - "welcome" (default): "Leena can't wait to welcome you ❣️" with `role` as a short line underneath
   * - "hosted": "Hosted by community lead, Leena", using `title` (lowercase, e.g. "community lead")
   * `photo` is optional. Only add a photo with their OK.
   */
  host?: {
    name: string;
    role?: string;
    title?: string;
    style?: "welcome" | "hosted";
    photo?: string;
  };
};

export function isWalk(e: EventItem): boolean {
  return e.kind ? e.kind === "walk" : /\bwalk/i.test(e.title);
}

/**
 * The list of events shown on /events and in its calendar.
 *
 * To add an event: copy one entry, change the fields, save. The calendar and
 * the "Coming up" / "Past events" lists sort themselves by date. Past events
 * stay on the calendar so people can see what we have done, they just move to
 * the "Past events" list once the day has passed.
 */
export const events: EventItem[] = [
  {
    slug: "tarot-reading",
    title: "The Journey Within: Tarot Workshop",
    date: "2026-09-20",
    start: "14:00",
    end: "16:00",
    where: "Østerås",
    price: "400 kr",
    blurb:
      "A 2-hour workshop with Melissa from Up Power Coaching, exploring the Major Arcana as a mirror for self-reflection.",
    href: "/events/tarot-reading",
  },
  {
    slug: "sunday-yin",
    title: "In for some yin? Free class with Studio13",
    date: "2026-10-11",
    start: "12:15",
    where: "Kuro, Grünerløkka",
    price: "Free",
    blurb:
      "Coffee at Kuro, a walk to the studio together, then a free yin class gifted by Studio13.",
    href: "/events/sunday-yin",
  },
  {
    slug: "board-game-meetup-3",
    title: "Board Game Meetup #3",
    date: "2026-09-02",
    start: "19:00",
    where: "Spilloteket, Kongens gate 7",
    price: "70 kr (50 kr students)",
    blurb: "Easy, social board games and a chance to meet new people.",
  },
  {
    slug: "board-game-meetup-4",
    title: "Board Game Meetup #4",
    date: "2026-09-17",
    start: "18:00",
    where: "Spilloteket, Kongens gate 7",
    price: "70 kr (50 kr students)",
    blurb: "Easy, social board games and a chance to meet new people.",
  },
  {
    slug: "clothing-swap-kulturhuset",
    title: "Clothing swap at Kulturhuset",
    date: "2026-11-04",
    start: "18:00",
    where: "Kulturhuset, Oslo",
    blurb:
      "A swap hosted by a community member, with room for an upcycle corner for ideas on fixing and reworking old pieces.",
  },
  {
    slug: "board-game-meetup-5",
    title: "Board Game Meetup #5",
    date: "2026-10-01",
    start: "18:00",
    where: "Spilloteket, Kongens gate 7",
    price: "70 kr (50 kr students)",
    blurb: "Easy, social board games and a chance to meet new people.",
  },
  {
    slug: "board-game-meetup-6",
    title: "Board Game Meetup #6",
    date: "2026-10-15",
    start: "18:00",
    where: "Spilloteket, Kongens gate 7",
    price: "70 kr (50 kr students)",
    blurb: "Easy, social board games and a chance to meet new people.",
  },
  {
    slug: "board-game-meetup-7",
    title: "Board Game Meetup #7",
    date: "2026-10-29",
    start: "18:00",
    where: "Spilloteket, Kongens gate 7",
    price: "70 kr (50 kr students)",
    blurb: "Easy, social board games and a chance to meet new people.",
  },
  {
    slug: "board-game-meetup-8",
    title: "Board Game Meetup #8",
    date: "2026-11-19",
    start: "18:00",
    where: "Spilloteket, Kongens gate 7",
    price: "70 kr (50 kr students)",
    blurb:
      "Easy, social board games and a chance to make new friends. Entry is paid at the bar, and you can bring your own food.",
  },
  {
    slug: "akerselva-walk-2026-11-21",
    title: "Akerselva walk with Karine & Ioana",
    date: "2026-11-21",
    start: "10:00",
    where: "Nydalen",
    price: "Free",
    blurb:
      "Our first walk led by community leads Karine and Ioana: from Nydalen along Akerselva down to the bottom of Grünerløkka. Bring a warm drink or grab one at Nydalen before we start.",
  },
  {
    slug: "sognsvann-walk-2026-11-28",
    title: "Sognsvann walk with Emma",
    date: "2026-11-28",
    start: "11:30",
    where: "Sognsvann T-bane",
    price: "Free",
    blurb:
      "A loop around Sognsvann led by Emma, meeting at Sognsvann T-bane station (line 5). Dress warm and wear good shoes, the path can be icy.",
  },
  {
    slug: "book-club-2026-11-22",
    title: "Book club: The Days of Abandonment (full)",
    date: "2026-11-22",
    start: "Time TBC",
    where: "Place shared in the Book club group",
    blurb:
      "This month we're discussing The Days of Abandonment by Elena Ferrante, with an optional ornament-painting session afterwards. This month is fully booked, but join the Book club WhatsApp group to hear about the next one.",
  },
  {
    slug: "girly-board-games-2026-11-24",
    title: "Girly Board Games Night (full)",
    date: "2026-11-24",
    start: "17:30",
    where: "At a member's home",
    blurb:
      "Sherlock Holmes Consulting Detective and story games with Kay. This one has reached capacity, but keep an eye on the Board and Card Games group for the next one.",
  },
  {
    slug: "iconapopquiz-2026-11-26",
    title: "IconaPopQuiz at Kulturhuset",
    date: "2026-11-26",
    start: "18:45",
    end: "21:30",
    where: "Kulturhuset, Youngs gate 6",
    blurb:
      "A pub quiz packed with pop culture: celebrity drama, film and TV trivia, music and more. Join the team via the Let's go to a quiz WhatsApp group.",
  },
  {
    slug: "akerselva-walk-2026-12-05",
    title: "River walk to Mathallen with Julie",
    date: "2026-12-05",
    start: "10:00",
    where: "Nydalen T-bane",
    price: "Free",
    blurb:
      "Community lead Julie leads the crew from outside Nydalen T-bane station, following the river downhill and ending with coffee at Mathallen.",
    host: { name: "Julie", style: "hosted", title: "community lead" },
  },
  {
    slug: "vision-board-workshop-2026-12-09",
    title: "Vision board workshop with Uliana (full)",
    date: "2026-12-09",
    start: "18:30",
    where: "Location shared after sign-up",
    price: "100 kr",
    blurb:
      "Set aside a few intentional hours to dream big and create your vision for 2027, guided by Uliana. Snacks and drinks provided. Bring your laptop or tablet. This one is fully booked, but keep an eye on our Instagram for the next one.",
    image: "/events/covers/vision-board.jpg",
    host: { name: "Uliana", style: "hosted" },
  },
  {
    slug: "wreath-decorating-2026-12-09",
    title: "Christmas wreath decorating at RE:FORM",
    date: "2026-12-09",
    start: "19:00",
    end: "21:00",
    where: "RE:FORM Pilates Studio",
    price: "OGS members get 100 kr off",
    blurb:
      "A cozy evening of holiday creativity. Decorate your own wreath with fresh evergreen branches, ribbons, ornaments and festive details. All materials, tea and snacks are included. Limited spots.",
    href: "https://app.fitssey.com/REFORMpilatesstudio/frontoffice/courses/B9A05844-49FD-4F64-A7CD-F13A6498EECF/overview",
    kind: "event",
  },
  {
    slug: "julebrus-taste-off-2026-12-10",
    title: "Julebrus Taste-Off with Leena",
    date: "2026-12-10",
    start: "18:00",
    end: "20:00",
    where: "Happis, Rostockgata 77",
    price: "150 kr",
    blurb:
      "Which Julebrus is actually the best in Norway? We'll taste different brands and regional favourites, rate them all and crown our champion. Hosted by community lead Leena. Space is limited.",
    href: "https://luma.com/8nzbe2t7",
    image: "/events/covers/julebrus-taste-off.jpg",
    host: { name: "Leena", role: "Community lead, moved here from California" },
  },
  {
    slug: "holiday-treat-swap-2026-12-14",
    title: "Your favourite holiday treat swap with Leena",
    date: "2026-12-14",
    start: "18:00",
    end: "21:00",
    where: "Kiosken Bar, Tordenskiolds gate 19",
    price: "Free",
    blurb:
      "Bring your favourite holiday treat to share and swap with the girls, and take home a few new favourites.",
    href: "https://luma.com/3cyrje4m",
    image: "/events/covers/holiday-treat-swap.jpg",
    host: { name: "Leena", style: "hosted", title: "community lead" },
  },
  {
    slug: "new-year-intention-setting-2027-01-03",
    title: "New Year Intention Setting (full)",
    date: "2027-01-03",
    start: "16:00",
    end: "18:00",
    where: "Hobo Hotel, The Tower (next to the bar)",
    price: "100 kr to reserve, non-refundable",
    blurb:
      "Start the year with intention. We'll share writing prompts to reflect on, then talk and share in between. Bring a notebook, laptop or phone to write your answers. All 15 spots are taken, but the waitlist is open.",
    href: "https://luma.com/pdx5p8er",
    linkLabel: "Join the waitlist",
    image: "https://images.lumacdn.com/gallery-images/tu/5fcec00a-6443-4762-8851-e50560ae904b.png",
    kind: "event",
    fullText: true,
    host: { name: "Leena and Karine", style: "hosted", title: "community leads" },
  },
  {
    slug: "oslo-street-food-dinner-2027-01-11",
    title: "Oslo Street Food dinner meetup",
    date: "2027-01-11",
    start: "18:00",
    end: "20:30",
    where: "Oslo Street Food, Torggata 16b",
    price: "Free to join, pay for your own food and drinks",
    blurb:
      "Dinner together at Oslo Street Food: pick from the food stalls, grab a table with the girls and meet some new faces.",
    href: "https://luma.com/g9tcqs6n",
    image: "/events/covers/oslo-street-food.jpg",
    host: { name: "Leena", role: "Community lead, moved here from California" },
  },
  {
    slug: "knitting-meetup-2027-01-14",
    title: "Knitting meetup with Leena",
    date: "2027-01-14",
    start: "17:00",
    end: "19:00",
    where: "Happis, Rostockgata 77, Bjørvika",
    price: "100 kr, non-refundable",
    blurb:
      "Bring your knitting and spend a cosy January evening with the girls at Happis. Come solo or bring a friend. 30 spots.",
    href: "https://luma.com/e09o4fbz",
    image: "https://images.lumacdn.com/gallery-images/6q/0e32007a-3303-4784-9d2e-08eaac161b1f.png",
    kind: "event",
    host: { name: "Leena", style: "hosted", title: "community lead" },
  },
  {
    slug: "vigeland-park-walk-2026-12-12",
    title: "Vigeland Park walk with Ioana & Karine",
    date: "2026-12-12",
    start: "10:00",
    where: "Vigeland Park, main gate",
    price: "Free",
    blurb:
      "A walk through Vigeland Park with community leads Ioana and Karine. Meet at the main gate. No sign-up needed, but join the walk's WhatsApp group for updates on the day.",
    href: "https://chat.whatsapp.com/LSh0uURqDMdEJn9IjoY3q9",
    linkLabel: "Join the WhatsApp group",
    image: "/events/covers/winter-snowflake.jpg",
    host: { name: "Ioana and Karine", style: "hosted", title: "community leads" },
  },
  {
    slug: "craftmas-friendsmas-2026-12-24",
    title: "Craftmas / Friendsmas on Christmas Eve",
    date: "2026-12-24",
    start: "18:00",
    where: "Nakeisha's home (shared by DM)",
    price: "Free, potluck",
    blurb:
      "A cozy Christmas Eve for anyone who'd like company: good food, knitting or any craft you enjoy, gingerbread decorating and relaxing with new friends. Whether you celebrate or not, you're welcome. Bring a dish to share. DM Nakeisha on Instagram (@threepagesin) to join.",
    kind: "event",
    fullText: true,
    image: "/events/covers/craftmas-ornaments.jpg",
    host: {
      name: "Nakeisha",
      role: "Library science student, co-host of yap & craft",
    },
  },
];

export function sortedEvents(list: EventItem[] = events) {
  return [...list].sort((a, b) =>
    `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`)
  );
}

/** Today's date in Oslo as YYYY-MM-DD, independent of the server's timezone. */
export function todayInOslo(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Oslo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
