"use server";

import { Resend } from "resend";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { roomWords } from "@/lib/room-words";
import { sayFull } from "@/lib/dates";
import { visitSchema, type FormResult, type VisitInput } from "@/lib/forms";

const callUs = `We couldn’t send that. Please call us on ${site.contact.phone}.`;

/** `website` is a field people never see. Only bots fill it in. */
export async function bookVisit(input: VisitInput & { website?: string }): Promise<FormResult> {
  if (input?.website) return { ok: true };
  const parsed = visitSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  if (isDemo) return { ok: true };

  const { RESEND_API_KEY, RESEND_FROM_EMAIL, LEADS_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !LEADS_EMAIL) {
    console.error("Email isn’t set up. See .env.example.");
    return { ok: false, message: callUs };
  }
  const v = parsed.data;
  const when = `${sayFull(v.day)} at ${v.time}`;
  const address = `${v.number} ${v.street}`;
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: RESEND_FROM_EMAIL,
      to: LEADS_EMAIL,
      subject: `Porch visit: ${address}, ${when}`.replace(/\s+/g, " "),
      text: [
        `Name: ${v.name}`,
        `Number: ${v.phone}`,
        `House: ${address}`,
        `Wants a visit: ${when}`,
        `About: ${roomWords(v.rooms)}`,
        `What stays: ${v.staying.length ? v.staying.join("; ") : "nothing taped yet"}`,
        "",
        "Nothing has been confirmed. Please text them back.",
      ].join("\n"),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    console.error("Email failed:", error instanceof Error ? error.message : "unknown");
    return { ok: false, message: callUs };
  }
}
