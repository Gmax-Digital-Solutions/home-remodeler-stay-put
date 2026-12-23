/**
 * Colour sets. Pick one in site.ts, or copy a block here and change the values.
 * The first photo has a pink front door, and every set has to live with that.
 * `npm test` checks that every pairing the site uses stays readable (WCAG AA).
 */
export type Palette = {
  label: string;
  /** It means "this stays": the house number, the tape, and the button on dark boards. */
  egg: string;
  /** That button under the mouse. */
  eggLight: string;
  /** All text on pale boards, and the dark boards. */
  iron: string;
  /** Press here, or come and see us. */
  door: string;
  doorDark: string;
  /** The page about what stays. */
  tub: string;
  /** The quietest board. */
  mist: string;
};

const sets = {
  egg: {
    label: "Egg",
    egg: "#F6B92F",
    eggLight: "#FFD057",
    iron: "#12332B",
    door: "#C9134F",
    doorDark: "#A20C3E",
    tub: "#C3DDBE",
    mist: "#E9F1E6",
  },
  bluebird: {
    label: "Bluebird",
    egg: "#93C9EC",
    eggLight: "#B7DDF5",
    iron: "#13244A",
    door: "#B93A12",
    doorDark: "#962C0B",
    tub: "#F7D98B",
    mist: "#EBF2F9",
  },
  mint: {
    label: "Mint",
    egg: "#8FD9BC",
    eggLight: "#B0E8D2",
    iron: "#1D2540",
    door: "#A8176F",
    doorDark: "#870F58",
    tub: "#FBCFC0",
    mist: "#EDF6F2",
  },
  coral: {
    label: "Coral",
    egg: "#FF9F8A",
    eggLight: "#FFBCAC",
    iron: "#34122F",
    door: "#0B6A6A",
    doorDark: "#075252",
    tub: "#FFDC93",
    mist: "#FBEFEC",
  },
} satisfies Record<string, Palette>;

export type PaletteId = keyof typeof sets;
export const palettes: Record<PaletteId, Palette> = sets;
export const paletteIds = Object.keys(sets) as PaletteId[];

const variables = (palette: Palette) =>
  Object.entries(palette)
    .filter(([key]) => key !== "label")
    .map(([key, value]) => `--c-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${value}`)
    .join(";");

/** The chosen set as CSS. The demo also carries the others, for the "Make it yours" panel. */
export const paletteCss = (chosen: PaletteId, all: boolean) =>
  [
    `:root{${variables(palettes[chosen])}}`,
    ...(all
      ? paletteIds.map((id) => `:root[data-palette="${id}"]{${variables(palettes[id])}}`)
      : []),
  ].join("");
