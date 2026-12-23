"use client";

import Link from "next/link";
import { useState } from "react";
import { visitHref } from "@/config/site";
import { keeps, staysPage } from "@/content/stays";
import { OWN_COUNT, OWN_MAX } from "@/lib/limits";
import { Fill } from "@/components/demo/company";
import { addOwn, dropOwn, flipKeep, useHouse } from "@/components/house/store";
import { Tape } from "@/components/house/tape";

/** Tape what you'd miss on the left, and page one of the plan writes itself on the right. */
export function Planner() {
  const { kept, own } = useHouse();
  const [text, setText] = useState("");
  const { tape, paper } = staysPage;
  const page = [
    ...keeps.filter((k) => kept.includes(k.slug)).map((k) => ({ name: k.name, how: k.how })),
    ...own.map((name) => ({ name, how: paper.ownHow })),
  ];
  return (
    <section className="bg-tub px-gutter py-gap">
      <div className="grid items-start gap-[clamp(40px,6vw,104px)] wide:grid-cols-2">
        <div className="min-w-0">
          <h2 className="house text-section">{tape.title}</h2>
          <p className="mt-4 max-w-[25em] text-lead">{tape.lead}</p>
          <div
            role="group"
            aria-label="What stays?"
            className="mt-7 flex flex-col items-start gap-1"
          >
            {keeps.map((k) => (
              <Tape key={k.slug} on={kept.includes(k.slug)} onClick={() => flipKeep(k.slug)}>
                {k.name}
              </Tape>
            ))}
            {own.map((name) => (
              <Tape key={name} on onClick={() => dropOwn(name)}>
                {name}
              </Tape>
            ))}
          </div>
          {own.length < OWN_COUNT && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addOwn(text);
                setText("");
              }}
              className="mt-7.5"
            >
              <label htmlFor="own" className="mb-2.5 block font-semibold">
                {tape.own}
              </label>
              <div className="flex flex-wrap gap-3">
                <input
                  id="own"
                  type="text"
                  autoComplete="off"
                  maxLength={OWN_MAX}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="field w-auto min-w-0 flex-[1_1_240px]"
                />
                <button type="submit" className="pick">
                  {tape.add}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="min-w-0 wide:sticky wide:top-8">
          <div className="bg-white px-[clamp(22px,3vw,48px)] pt-[clamp(28px,3.2vw,52px)] pb-[clamp(34px,3.6vw,56px)]">
            <p className="mb-1.5 flex justify-between gap-5">
              <span>
                <Fill text={paper.plan} />
              </span>
              <span>{paper.page}</span>
            </p>
            <h2 className="house text-[clamp(38px,3.8vw,62px)] leading-none">{paper.title}</h2>
            <div aria-live="polite" className="mt-6.5">
              {page.length ? (
                <ul className="flex flex-col gap-4.5">
                  {page.map((x) => (
                    <li key={x.name}>
                      <p className="text-[22px] leading-[1.35] font-bold wrap-anywhere">{x.name}</p>
                      <p className="mt-0.5">{x.how}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{paper.none}</p>
              )}
            </div>
            <p className="mt-8.5 border-t-2 border-iron pt-4.5">{paper.signed}</p>
          </div>
          <Link href={visitHref} className="mt-6 btn-door">
            {paper.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
