import type { ImageKey } from "@/config/images";

/**
 * SAMPLE WEEKS AND PRICES. The home page, this page and the booking page all share this list.
 * `door` is the colour the closed door is painted.
 */
export type Room = {
  slug: string;
  name: string;
  image: ImageKey;
  door: "door" | "tub" | "iron" | "egg" | "mist";
  line: string;
  changes: string;
  stays: string;
  weeks: number;
  from: number;
};

export const rooms: Room[] = [
  {
    slug: "kitchen",
    name: "Kitchen",
    image: "greenKitchen",
    door: "door",
    line: "Everyone ends up in here anyway.",
    changes: "Cabinets, counters, lights, and where the fridge lives.",
    stays: "The window, and the spot where the dog sleeps.",
    weeks: 9,
    from: 48000,
  },
  {
    slug: "bathroom",
    name: "Bathroom",
    image: "yellowBathroom",
    door: "tub",
    line: "Hot water before you’ve finished yawning.",
    changes: "The tub or shower, the tile, the fan, and that light that makes you look tired.",
    stays: "The floorboards, if they’re good. They often are.",
    weeks: 5,
    from: 22000,
  },
  {
    slug: "bedroom",
    name: "Bedroom",
    image: "unmadeBed",
    door: "iron",
    line: "Sundays start later in here.",
    changes: "Closets, windows, and outlets on both sides of the bed.",
    stays: "Which side is yours.",
    weeks: 4,
    from: 16000,
  },
  {
    slug: "living-room",
    name: "Living room",
    image: "dancingWide",
    door: "egg",
    line: "Room to dance, it turns out.",
    changes: "One wall, usually. Now and then, two.",
    stays: "The good chair.",
    weeks: 7,
    from: 31000,
  },
  {
    slug: "porch",
    name: "Porch",
    image: "rockingChair",
    door: "mist",
    line: "The best room doesn’t have walls.",
    changes: "Steps, rails, screens and a fan.",
    stays: "The rocking chair, and whoever walks by.",
    weeks: 3,
    from: 14000,
  },
];

export const findRoom = (slug: string) => rooms.find((r) => r.slug === slug);

export const roomsPage = {
  title: "Open a door.",
  lead: "Which room at {at} has had enough? Pick its door and look at the other side.",
  labels: {
    changes: "What usually changes",
    stays: "What usually stays",
    cost: "How long, and how much",
  },
  together: {
    title: "Two rooms don’t take twice as long.",
    lead: "Same crew, same dust wall, one permit run. Tape the rooms you’re tired of.",
    /** Taped when the page opens, to show how it works. */
    sample: ["kitchen", "bathroom"],
    none: { big: "No rush", text: "Nothing taped yet. Start with the room you complain about." },
    one: "Tape another and see what it adds.",
    note: "Sample weeks and starting prices. Your real ones come in writing, line by line, after we’ve seen the house.",
  },
  close: {
    title: "Which one first?",
    text: "Tell us on the porch. If you can’t choose, we’ll ask which door you keep closed when people come over.",
  },
};
