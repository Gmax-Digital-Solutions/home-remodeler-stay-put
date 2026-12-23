import type { ImageKey } from "@/config/images";

/** SAMPLE NAMES on stock photos. `board` is the colour the name is painted on. */
type Person = {
  name: string;
  image: ImageKey;
  job: string;
  ask: string;
  board: "egg" | "white" | "tub" | "door";
};

export const crew: Person[] = [
  {
    name: "Walt",
    image: "bigLaugh",
    job: "Runs your job and keeps your key.",
    ask: "Ask what he’d do if it were his house.",
    board: "egg",
  },
  {
    name: "June",
    image: "windowMaker",
    job: "Windows, trim, and anything older than you.",
    ask: "Ask to see the window from 1911.",
    board: "white",
  },
  {
    name: "Rosa",
    image: "sanding",
    job: "Counters, built-ins, and the table you almost threw out.",
    ask: "Ask about the scratch. She may keep it.",
    board: "tub",
  },
  {
    name: "Cal",
    image: "youngCarpenter",
    job: "Framing, floors, and carrying the heavy end.",
    ask: "Ask him what’s for lunch.",
    board: "door",
  },
];

export const peoplePage = {
  title: "Four people. You’ll know their coffee.",
  lead: "The same four, every day, start to finish. You meet them before you sign.",
  key: {
    title: "One key, one pocket",
    lead: "Walt signs for your key on a piece of paper, and you keep the paper.",
    text: [
      "It never goes under a mat, on a hook or in a lockbox. On the last day he hands it back, and you tear the paper up.",
      "If you’d rather be home when we’re there, we’ll work to your hours and never need one.",
    ],
  },
  guests: {
    title: "Nobody turns up by surprise.",
    text: "If an electrician or an inspector has to come, you get a name, a photo and a time the night before.",
  },
  papers: {
    title: "Check us first",
    lead: "You’re letting strangers in. Look us up.",
    list: [
      ["Florida contractor license", "[License number], and a link to the state’s own lookup"],
      ["Insurance", "[Insurer and policy], covering your house and our people"],
      ["Background checks", "[Company], on everyone who comes through the door"],
      ["Three past customers", "[Names, streets and numbers]. We’ll ask them first"],
    ],
    sample:
      "Walt, June, Rosa and Cal are sample names on stock photos. A real crew, with real papers, goes here.",
  },
  close: {
    title: "Come and shake hands.",
    text: "Walt does the first visit himself. He’ll bring his own coffee.",
  },
};
