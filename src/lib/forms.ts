import { z } from "zod";
import { site } from "@/config/site";
import { keeps } from "@/content/stays";
import { visit } from "@/content/visit";
import { isName, isNumber, isPhone, needs, stillNeed } from "@/lib/checks";
import { todayIn } from "@/lib/dates";
import { OWN_COUNT, OWN_MAX } from "@/lib/limits";
import { openDays } from "@/lib/visits";
import { roomSlugs } from "@/lib/work";

/** Checked again on the server, so nobody can skip the rules on the page. */
export const visitSchema = z.object({
  number: z.string().refine(isNumber, stillNeed([needs.number])),
  street: z
    .string()
    .trim()
    .min(1, stillNeed([needs.street]))
    .max(80, "That street name is too long."),
  rooms: z.array(z.enum([...roomSlugs, ...visit.others.map((o) => o.slug)])).max(8),
  /** What they taped, in words. Only what they chose themselves, never the samples. */
  staying: z.array(z.string().trim().min(1).max(OWN_MAX)).max(keeps.length + OWN_COUNT),
  day: z
    .string()
    .refine((v) => openDays(todayIn()).includes(v), "That day has just gone. Pick another."),
  time: z.enum(site.booking.times, stillNeed([needs.time])),
  name: z
    .string()
    .trim()
    .max(40, "That name is too long.")
    .refine(isName, stillNeed([needs.name])),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine(isPhone, stillNeed([needs.phone])),
});

export type VisitInput = z.input<typeof visitSchema>;
export type FormResult = { ok: true } | { ok: false; message: string };
