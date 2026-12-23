"use client";

import { rooms, roomsPage } from "@/content/rooms";
import { roomWords } from "@/lib/room-words";
import { together, usd } from "@/lib/work";
import { flipRoom, useHouse } from "@/components/house/store";
import { Tape } from "@/components/house/tape";

/** Tape a few rooms and see how long they take together. The booking page remembers them. */
export function Together({ isDemo }: { isDemo: boolean }) {
  const { title, lead, none, one, note, sample } = roomsPage.together;
  const { rooms: chosen } = useHouse();
  const taped = chosen ?? sample;
  const { weeks, apart, from } = together(taped);
  return (
    <section className="bg-iron px-gutter py-gap text-white">
      <div className="grid items-start gap-[clamp(40px,6vw,104px)] wide:grid-cols-2">
        <div className="min-w-0">
          <h2 className="house text-section">{title}</h2>
          <p className="mt-5 max-w-[25em] text-lead">{lead}</p>
          <div
            role="group"
            aria-label="Rooms to do"
            className="mt-7.5 flex flex-col items-start gap-1"
          >
            {rooms.map((r) => (
              <Tape
                key={r.slug}
                on={taped.includes(r.slug)}
                onClick={() => flipRoom(r.slug, taped)}
              >
                {r.name}
              </Tape>
            ))}
          </div>
        </div>
        <div>
          <div aria-live="polite">
            <p className="font-house text-[clamp(70px,7.8vw,150px)] leading-[0.95] font-bold tracking-[-0.04em] whitespace-nowrap text-egg max-wide:text-[min(17vw,110px)]">
              {taped.length ? `${weeks} weeks` : none.big}
            </p>
            <p className="mt-5.5 min-h-[5.5em] max-w-[23em] text-lead">
              {!taped.length
                ? none.text
                : taped.length === 1
                  ? `The ${roomWords(taped).slice(4)}, from ${usd(from)}. ${one}`
                  : `The ${roomWords(taped).slice(4)} together, from ${usd(from)}. One after another would be ${apart} weeks.`}
            </p>
          </div>
          {isDemo && <p className="max-w-[34em] text-fine text-tub">{note}</p>}
        </div>
      </div>
    </section>
  );
}
