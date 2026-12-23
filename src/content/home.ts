import type { ImageKey } from "@/config/images";

type Scene = { image: ImageKey; line: string; note: string; link?: string };

/** {at} becomes the visitor's house number. {company} and {city} come from site.ts. */
export const home = {
  title: ["Keep the address.", "Change everything", "behind it."],
  lead: "{city} remodeling, for people who love their street and have outgrown their house.",
  numberLabel: "That’s the house number. Type yours.",

  /** The rooms that go by behind the number. */
  scenes: [
    {
      image: "redKitchen",
      line: "Same address. New Sunday mornings.",
      note: "Kitchens take about nine weeks.",
    },
    {
      image: "yellowBathroom",
      line: "A door that locks, and forty minutes.",
      note: "Bathrooms take about five weeks.",
    },
    {
      image: "sunnyLivingRoom",
      line: "The chair the sun finds at four.",
      note: "Opening up a living room takes about seven weeks.",
      link: "Open more doors",
    },
  ] satisfies Scene[] as Scene[],

  stays: {
    title: "First, tell us what stays.",
    lead: "Before we draw a line, we walk the house with a roll of tape. Whatever you tape, nobody touches.",
    none: "Nothing taped yet. Tap whatever you’d hate to lose.",
    note: "We write it on page one of the plan for {at}.",
    link: "Start page one",
  },

  /**
   * What leaving would cost. SAMPLE RATES: check them for the client's area. What the money
   * buys instead comes from the prices in rooms.ts.
   */
  moving: {
    title: "What would leaving cost?",
    ask: "Slide to what your house would sell for.",
    price: { least: 200000, most: 900000, step: 10000, start: 420000 },
    shares: [
      { label: "Agents’ fees at 5.5%", rate: 0.055 },
      { label: "Closing on the next place at 2.5%", rate: 0.025 },
    ],
    flat: { label: "Movers, and a week of takeout", cost: 3800 },
    answer: "And you haven’t bought a single tile. At {at}, that’s {buys}.",
    note: "Sample rates and sample prices, to show the idea. Yours will differ, and we’ll work out the real sum with you, even if it says move.",
  },

  dance: "You built a life here. Don’t pack it.",

  day: {
    title: "A Tuesday at {at}",
    lead: "You’ll live here while we work, so we act like guests.",
    hours: [
      ["7:45", "We knock. We have a key, and we still knock."],
      ["8:00", "The dust wall zips shut and the radio goes on, low."],
      ["12:30", "Lunch, on our own tailgate."],
      ["4:00", "Floors swept, tools in the truck, a note on the counter about tomorrow."],
      ["6:00", "You cook dinner. The sink works tonight. It works every night."],
    ],
    crew: "The same crew comes every day, and you meet them before you sign anything.",
    link: "See all nine weeks",
  },

  close: {
    title: "And the porch stays right where you left it.",
    text: "That’s where we start. One hour, no charge, and you do most of the talking.",
  },
};
