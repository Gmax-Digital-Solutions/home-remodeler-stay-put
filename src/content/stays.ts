/** Things people hate to lose, and how each is protected. The first six are on the home page. */
export type Keep = { slug: string; name: string; short: string; how: string };

export const keeps: Keep[] = [
  {
    slug: "oak",
    name: "The oak",
    short: "the oak",
    how: "Nobody parks, piles or digs under it. We fence it off as wide as its branches.",
  },
  {
    slug: "neighbors",
    name: "The neighbors",
    short: "the neighbors",
    how: "They get the dates and our number before you have to explain anything.",
  },
  {
    slug: "heights",
    name: "The kids’ heights on the door frame",
    short: "the kids’ heights",
    how: "That board comes off in one piece, gets wrapped, and goes back where it was.",
  },
  {
    slug: "stair",
    name: "The creaky third stair",
    short: "the third stair",
    how: "We fix what holds it up and leave the creak.",
  },
  {
    slug: "window",
    name: "The kitchen window",
    short: "the kitchen window",
    how: "Same opening, same view. We mend it so it finally slides.",
  },
  {
    slug: "tile",
    name: "Grandma’s tile",
    short: "Grandma’s tile",
    how: "We lift it, clean it, number it, and set it again in the same order.",
  },
  {
    slug: "light",
    name: "The morning light",
    short: "the morning light",
    how: "We check where it falls before we move a wall.",
  },
  {
    slug: "dog",
    name: "The dog’s routine",
    short: "the dog’s routine",
    how: "One door stays his. Everyone on the crew learns the gate.",
  },
];

/** Taped when the site opens, to show how it works. Never sent with a booking. */
export const sampleKeeps = ["oak", "neighbors", "stair"];

export const staysPage = {
  title: "What would you miss?",
  lead: "Most remodelers ask what you want. We ask this first.",
  tape: {
    title: "Tape it down.",
    lead: "Tap whatever you’d hate to lose. It goes on page one.",
    own: "Something only you’d know about",
    add: "Tape it",
  },
  paper: {
    plan: "The plan for {at}",
    page: "Page 1",
    title: "What stays",
    ownHow: "You know why. Tell us on the porch.",
    none: "Nothing yet, so everything’s up for discussion. Tap one thing you’d miss.",
    signed: "Signed by you and by us, before page two gets written.",
    button: "Take this to a porch visit",
  },
  mend: {
    title: "Old isn’t the problem. Drafty is.",
    text: "We’d rather mend a good window than sell you a new one.",
  },
  goes: {
    title: "And what can’t stay",
    lead: "If something has to go, you’ll hear it from us before you’ve fallen in love with a plan.",
    items: [
      { title: "Wiring that gets warm", text: "No wall is pretty enough to close back over it." },
      { title: "Wood gone soft", text: "We’ll push a screwdriver in and let you watch." },
      {
        title: "Lead paint and asbestos",
        text: "Common in older houses. We send samples to a lab, and a licensed crew removes it if it’s there.",
      },
      {
        title: "A wall that’s holding up the roof",
        text: "It can move, but it needs an engineer and a beam. We’ll price both ways.",
      },
    ],
  },
  close: {
    title: "Now, the fun part.",
    text: "With page one signed, we can talk about everything else.",
  },
};
