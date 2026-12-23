"use client";

import Image from "next/image";
import { useState } from "react";
import { images } from "@/config/images";
import { rooms, roomsPage } from "@/content/rooms";
import { usd } from "@/lib/work";
import { useSwap } from "@/components/motion/use-swap";
import { paint } from "@/components/ui/board";

/** Five painted doors. One is always open. */
export function Hall() {
  const [open, setOpen] = useState(rooms[0].slug);
  const room = rooms.find((r) => r.slug === open) ?? rooms[0];
  const inside = useSwap<HTMLDivElement>(open);
  const { labels } = roomsPage;
  return (
    <section aria-label="Rooms" className="bg-white">
      <div className="hall">
        {rooms.map((r) => (
          <button
            key={r.slug}
            type="button"
            aria-expanded={r.slug === open}
            aria-controls="inside"
            aria-label={r.name}
            onClick={() => setOpen(r.slug)}
            className="doorway"
          >
            <Image
              src={images[r.image].src}
              alt=""
              fill
              sizes="(width < 961px) 130vw, 75vw"
              className="object-cover"
              style={{ objectPosition: images[r.image].focus }}
            />
            <span className={`leaf ${paint[r.door]}`}>
              <b>{r.name}</b>
              <span className="knob" />
            </span>
          </button>
        ))}
      </div>
      <div
        id="inside"
        ref={inside}
        aria-live="polite"
        className="grid items-start gap-x-[clamp(40px,6vw,104px)] gap-y-8 px-gutter py-[clamp(40px,5vw,80px)] wide:min-h-[clamp(300px,30vw,520px)] wide:grid-cols-2"
      >
        <h2 className="house text-section">{room.line}</h2>
        <dl className="grid gap-4.5 text-[clamp(20px,1.6vw,24px)] leading-[1.38]">
          <div>
            <dt className="font-bold">{labels.changes}</dt>
            <dd>{room.changes}</dd>
          </div>
          <div>
            <dt className="font-bold">{labels.stays}</dt>
            <dd>{room.stays}</dd>
          </div>
          <div>
            <dt className="font-bold">{labels.cost}</dt>
            <dd>
              About {room.weeks} weeks, from {usd(room.from)}.
            </dd>
          </div>
          <div className="sr-only">
            <dt>In the photo</dt>
            <dd>{images[room.image].alt}.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
