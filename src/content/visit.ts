/** {lead} is the person in site.ts who does the first visit. */
export const visit = {
  title: ["Put out", "two chairs."],
  lead: "One hour on your porch, no charge. You do most of the talking.",
  questions: {
    where: "We’re coming to",
    rooms: "About the",
    day: "On",
    time: "At",
    me: "And you are",
  },
  number: "House number",
  street: "Street",
  /** Offered after the rooms. Picking one clears the rest. */
  others: [
    { slug: "whole-house", name: "whole house" },
    { slug: "not-sure", name: "not sure yet" },
  ],
  name: "Your first name",
  phone: "A number we can text",
  privacy: "How we handle it",
  button: "Book the porch",
  staying: "Staying: {list}.",
  done: {
    title: "See you on the porch, {name}.",
    next: "{lead} will look for {address}. Before then, walk around with a roll of tape and mark what stays.",
    nextTaped: "{lead} will look for {address}, with page one already filled in.",
    change: "Change something",
    demo: "This is a concept site, so nothing was sent and nobody’s on the way. On a real one, you’d get a text now.",
    live: "We’ll text you to confirm. If that hour is taken, we’ll suggest another.",
  },
};
