/** A sample kitchen, week by week. `noise` runs from 1 (quiet) to 5 (go out for dinner). */
export type Week = { noise: 1 | 2 | 3 | 4 | 5; what: string; dinner: string };

export const weeks: Week[] = [
  {
    noise: 2,
    what: "We move your kitchen into the dining room. Fridge, kettle, and a sink on legs.",
    dinner: "At your own table, on real plates.",
  },
  {
    noise: 5,
    what: "The old cabinets and floor come out. It’s the worst week, and it’s early.",
    dinner: "Somewhere with a patio. We’ll text when it’s quiet.",
  },
  {
    noise: 4,
    what: "Pipes and wires move. Water’s off Tuesday, nine to noon.",
    dinner: "In the dining room. Shout for the salt.",
  },
  {
    noise: 3,
    what: "The inspector comes, then the walls close up.",
    dinner: "In the dining room.",
  },
  {
    noise: 1,
    what: "Plaster dries. Nobody can hurry it, so nobody’s here much.",
    dinner: "Anywhere. Invite someone.",
  },
  {
    noise: 3,
    what: "The floor goes down. Socks only.",
    dinner: "In the dining room, shoes by the door.",
  },
  {
    noise: 3,
    what: "Cabinets go in. This is the day you start taking photos.",
    dinner: "Standing up, looking at the cabinets.",
  },
  {
    noise: 2,
    what: "Counters, tile and lights. The new sink works by Friday.",
    dinner: "At the new counter, on the last clean box.",
  },
  {
    noise: 1,
    what: "Paint, handles, and the list of small things you’ve spotted. We do all of them.",
    dinner: "You cook. We’re gone by four.",
  },
];

/** What each level of noise is called, and how big the word gets. */
export const noises = [
  { word: "Quiet.", size: 0.46 },
  { word: "Some banging.", size: 0.58 },
  { word: "Talk louder.", size: 0.72 },
  { word: "Properly loud.", size: 0.84 },
  { word: "Go get tacos.", size: 1 },
];

export const livingPage = {
  title: "Nine weeks, and you still live here.",
  lead: "A kitchen, week by week. Slide through it and see how loud it gets and where you’ll eat.",
  /** The slider opens here. */
  start: 2,
  /** From this week on, the photo shows the finished kitchen. */
  finished: 8,
  dinner: "Dinner",
  note: "The bigger the word, the louder the week. A sample kitchen; yours gets its own calendar.",
  rules: {
    title: "It’s your house. We follow the rules.",
    list: [
      ["Shoes", "Off, once we’re past the dust wall."],
      ["Bathroom", "We bring our own. Yours stays yours."],
      ["Radio", "Low, and off when the baby’s down."],
      ["Trash", "Leaves every day, with us."],
      ["The gate", "Shut. The dog has met all of us."],
      ["Smoking", "No. Not by the truck either."],
    ],
    own: "Got a rule of your own? Write it on the dust wall. We bring the marker.",
  },
  find: {
    title: "When we find something behind the wall",
    lead: "Old houses keep secrets. Here’s what happens on the day we meet one of yours.",
    steps: [
      ["We stop.", "Nobody covers it up and nobody guesses."],
      ["You see it.", "A photo within the hour, or come and look."],
      ["You get a price.", "In writing, before anyone touches it."],
      ["You choose.", "Fix it now, fix it later, or ask someone else."],
    ],
  },
  close: {
    title: "Still want to live here?",
    text: "Good. Come out to the porch and ask us the awkward questions.",
  },
};
