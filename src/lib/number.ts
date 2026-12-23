/** How wide each digit of Corben Bold is, so the plate always fits the number exactly. */
const WIDTHS = [0.816, 0.551, 0.62, 0.635, 0.733, 0.612, 0.759, 0.614, 0.745, 0.759];
/** Longer numbers get smaller. */
const SIZES = [1, 1, 1, 0.9, 0.72];

export const cleanNumber = (typed: string) => typed.replace(/\D/g, "").slice(0, 5);

/** The size (1 is full size) and the width in ems for a number of one to five digits. */
export function fit(number: string) {
  const width = number ? [...number].reduce((sum, d) => sum + WIDTHS[+d], 0) : 2.6;
  return { size: SIZES[Math.max(number.length, 1) - 1], width: +(width + 0.06).toFixed(3) };
}

/** The house numbers you'd pass on the way to this one, on the same side of the street. */
export function walkTo(number: string, steps = 9) {
  const end = Number(number);
  const all = Array.from({ length: steps + 1 }, (_, i) => end - 2 * (steps - i));
  return all.filter((n) => n > 0 && String(n).length === number.length).map(String);
}
