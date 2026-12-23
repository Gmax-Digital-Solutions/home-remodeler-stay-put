import { home } from "@/content/home";
import { findRoom, rooms } from "@/content/rooms";

export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/** Several rooms at once: how long, from how much, and how long one after another. */
export function together(slugs: string[]) {
  const picked = slugs.map(findRoom).filter((r) => r !== undefined);
  const weeks = picked.map((r) => r.weeks);
  const apart = weeks.reduce((a, b) => a + b, 0);
  const longest = Math.max(0, ...weeks);
  return {
    // Rooms done together overlap: the longest one, plus two fifths of the others.
    weeks: Math.round(longest + (apart - longest) * 0.4),
    apart,
    from: picked.reduce((sum, r) => sum + r.from, 0),
  };
}

const price = (...slugs: string[]) =>
  slugs.reduce((sum, slug) => sum + (findRoom(slug)?.from ?? Infinity), 0);

/** What the same money would do to the house instead, dearest first. */
const buys: [number, string][] = [
  [price("kitchen", "bathroom"), "a kitchen and a bathroom"],
  [price("kitchen"), "a kitchen"],
  [price("bathroom", "porch"), "a bathroom and a screened porch"],
  [price("bathroom"), "a new bathroom"],
];
buys.sort((a, b) => b[0] - a[0]);

export function moving(value: number) {
  const { shares, flat } = home.moving;
  const rows = [
    ...shares.map((s) => ({ label: s.label, cost: value * s.rate })),
    { label: flat.label, cost: flat.cost },
  ];
  const total = rows.reduce((sum, r) => sum + r.cost, 0);
  return { rows, total, buys: buys.find(([cost]) => cost <= total)?.[1] ?? "most of a bathroom" };
}

export const roomSlugs = rooms.map((r) => r.slug);
