"use client";

import { useState } from "react";
import { home } from "@/content/home";
import { moving, usd } from "@/lib/work";
import { Fill } from "@/components/demo/company";

/** What moving alone would cost, and what that money would do to the house instead. */
export function Moving({ isDemo }: { isDemo: boolean }) {
  const { price, title, ask, answer, note } = home.moving;
  const [value, setValue] = useState(price.start);
  const { rows, total, buys } = moving(value);
  return (
    <section id="move" className="bg-iron px-gutter py-gap text-white">
      <div className="grid items-start gap-[clamp(44px,7vw,120px)] wide:grid-cols-2">
        <div>
          <h2 className="house text-section">{title}</h2>
          <label htmlFor="worth" className="mt-5.5 block max-w-[25em] text-lead">
            {ask}
          </label>
          <p
            aria-hidden="true"
            className="mt-7.5 font-house text-[clamp(36px,3.6vw,58px)] leading-[1.1] font-bold tracking-[-0.025em]"
          >
            {usd(value)}
          </p>
          <input
            id="worth"
            type="range"
            min={price.least}
            max={price.most}
            step={price.step}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            aria-valuetext={usd(value)}
            className="rail"
          />
          <dl className="mt-4.5">
            {rows.map((r) => (
              <div key={r.label} className="flex justify-between gap-5 py-2.5">
                <dt>{r.label}</dt>
                <dd className="font-semibold tabular-nums">{usd(r.cost)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <div aria-live="polite">
            <p className="font-house text-[clamp(76px,8.7vw,168px)] leading-[0.95] font-bold tracking-[-0.04em] text-egg max-wide:text-[min(19vw,120px)]">
              {usd(total)}
            </p>
            <p className="mt-5 min-h-[4.1em] max-w-[22em] text-lead">
              <Fill text={answer.replace("{buys}", buys)} />
            </p>
          </div>
          {isDemo && <p className="mt-5.5 max-w-[34em] text-fine text-tub">{note}</p>}
        </div>
      </div>
    </section>
  );
}
