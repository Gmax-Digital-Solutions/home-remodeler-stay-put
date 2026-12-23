import type { PaletteId } from "./palettes";

/**
 * START HERE. Everything that changes from one remodeler to the next.
 * The wording of each page lives in src/content, photos in src/config/images.ts,
 * and colours in src/config/palettes.ts.
 */
export const site = {
  /** The logo is the name in text. */
  name: "Stay Put",
  description:
    "Jacksonville remodeling, for people who love their street and have outgrown their house.",
  palette: "egg" as PaletteId,

  /** The number on the house until a visitor types their own. One to five digits. */
  sampleNumber: "1027",

  /** Gliding mouse-wheel scroll. Set to false for the browser's own. */
  smoothScroll: true,

  /* Sample contact details. The 555-01xx numbers are reserved for fiction. */
  contact: {
    phone: "(904) 555-0127",
    email: "hello@example.com",
    street: "[Street address]",
    city: "Jacksonville",
    state: "Florida",
    hours: "Monday to Friday, 7:30 to 5",
    license: "Contractor license [number]",
  },

  /** Who does the first visit. Used on the booking and privacy pages. */
  lead: "Walt",

  /** The booking page. */
  booking: {
    label: "Book a porch visit",
    /** Already use Calendly, Jobber, Houzz Pro or similar? Paste the link and every button goes there. */
    url: "",
    times: ["8:00 am", "10:30 am", "1:00 pm", "3:30 pm", "5:30 pm"],
    /** Days of the week with no visits. 0 is Sunday. */
    closed: [0],
    /** Days closed every year, as month and day. */
    holidays: ["01-01", "07-04", "12-24", "12-25", "12-31"],
    /** How many days ahead people book, at the least, and how many days they can pick from. */
    notice: 2,
    choices: 6,
    timeZone: "America/New_York",
  },

  /** Shown across the top of the page. */
  nav: [
    { label: "Rooms", href: "/rooms" },
    { label: "What stays", href: "/what-stays" },
    { label: "Living through it", href: "/living-through-it" },
    { label: "Who comes in", href: "/who-comes-in" },
  ],

  /** Who built it. Used by the demo notes and the "Make it yours" panel. */
  agency: { name: "GMAX Digital Solutions", short: "GMAX", url: "https://gmaxdigitals.com" },
};

export const visitHref = site.booking.url || "/visit";
export const phoneHref = `tel:+1${site.contact.phone.replace(/\D/g, "")}`;
