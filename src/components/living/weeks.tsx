"use client";

import Image from "next/image";
import { useState } from "react";
import { images } from "@/config/images";
import { livingPage, noises, weeks } from "@/content/living";

/** Slide through a kitchen, one week at a time. The louder the week, the bigger the word. */
export function Weeks({ isDemo }: { isDemo: boolean }) {
  const [week, setWeek] = useState(livingPage.start);
  const now = weeks[week - 1];
  const { word, size } = noises[now.noise - 1];
  const finished = week >= livingPage.finished;
  return (
    <section
      aria-label="Week by week"
      className="grid bg-iron text-white wide:grid-cols-[1.1fr_1fr]"
    >
      <div className="relative min-h-[clamp(300px,90vw,700px)] overflow-hidden">
        {(["miterSaw", "greenKitchen"] as const).map((key, i) => (
          <Image
            key={key}
            src={images[key].src}
            alt={images[key].alt}
            aria-hidden={finished !== !!i}
            fill
            preload={!i}
            sizes="(width < 961px) 140vw, 1100px"
            className={`object-cover transition-opacity duration-700 ${i && !finished ? "opacity-0" : ""}`}
            style={{ objectPosition: images[key].focus }}
          />
        ))}
      </div>
      <div className="flex min-w-0 flex-col justify-center px-gutter py-gap wide:pl-[clamp(20px,4.4vw,72px)]">
        <label htmlFor="week" className="house text-[clamp(34px,3.4vw,54px)] leading-[1.1]">
          Week {week}
        </label>
        <input
          id="week"
          type="range"
          min={1}
          max={weeks.length}
          value={week}
          onChange={(e) => setWeek(Number(e.target.value))}
          aria-valuetext={`Week ${week}, ${word}`}
          className="rail"
        />
        <div aria-live="polite" className="min-h-[25em]">
          <div className="flex h-[10.6em] items-center">
            <p
              className="house leading-[0.98] text-egg transition-[font-size] duration-350 ease-[cubic-bezier(.3,.9,.3,1)]"
              style={{ fontSize: `calc(clamp(56px, 6vw, 104px) * ${size})` }}
            >
              {word}
            </p>
          </div>
          <p className="max-w-[24em] text-lead">{now.what}</p>
          <p className="mt-5.5 font-bold">{livingPage.dinner}</p>
          <p className="mt-0.5 max-w-[24em] text-lead">{now.dinner}</p>
        </div>
        {isDemo && <p className="mt-3.5 max-w-[32em] text-fine text-tub">{livingPage.note}</p>}
      </div>
    </section>
  );
}
