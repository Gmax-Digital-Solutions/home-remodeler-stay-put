import { findRoom } from "@/content/rooms";
import { listOf } from "./checks";

/** ["kitchen", "porch"] becomes "the kitchen and porch". */
export function roomWords(slugs: string[]) {
  if (slugs.includes("whole-house")) return "the whole house";
  const names = slugs.flatMap((slug) => findRoom(slug)?.name.toLowerCase() ?? []);
  return names.length ? `the ${listOf(names)}` : "not sure yet";
}
