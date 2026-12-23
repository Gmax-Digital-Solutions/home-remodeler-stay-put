"use client";

import Link from "next/link";
import { home } from "@/content/home";
import { keeps } from "@/content/stays";
import { listOf } from "@/lib/checks";
import { Fill } from "@/components/demo/company";
import { flipKeep, useHouse } from "@/components/house/store";
import { Tape } from "@/components/house/tape";

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The short list of what stays. The whole one is on its own page and shares the same tape. */
export function Keeping() {
  const { kept, own } = useHouse();
  const said = [...keeps.filter((k) => kept.includes(k.slug)).map((k) => k.short), ...own];
  const plural = said.length > 1 || kept.includes("neighbors") || kept.includes("heights");
  return (
    <>
      <div role="group" aria-label="What stays?" className="mt-8.5 flex flex-col items-start gap-1">
        {keeps.slice(0, 6).map((k) => (
          <Tape key={k.slug} on={kept.includes(k.slug)} onClick={() => flipKeep(k.slug)}>
            {k.name}
          </Tape>
        ))}
      </div>
      <div className="mt-8.5 min-h-[7em] max-w-[25em] text-lead">
        <p aria-live="polite">
          {said.length ? (
            <>
              <strong className="wrap-anywhere">
                {capital(listOf(said))} {plural ? "stay" : "stays"}.
              </strong>{" "}
              <Fill text={home.stays.note} />
            </>
          ) : (
            <strong>{home.stays.none}</strong>
          )}
        </p>
        <Link href="/what-stays" className="inline-block py-2 link">
          {home.stays.link}
        </Link>
      </div>
    </>
  );
}
