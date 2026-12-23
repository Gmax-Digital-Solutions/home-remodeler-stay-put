"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { bookVisit } from "@/app/actions";
import { images } from "@/config/images";
import { phoneHref, site } from "@/config/site";
import { findRoom, rooms as allRooms } from "@/content/rooms";
import { visit } from "@/content/visit";
import { isName, isNumber, isPhone, listOf, needs, stillNeed } from "@/lib/checks";
import { say, sayFull } from "@/lib/dates";
import { roomWords } from "@/lib/room-words";
import { useToday } from "@/lib/use-today";
import { openDays } from "@/lib/visits";
import { NumberBox } from "@/components/house/number-box";
import { setHouse, useHouse } from "@/components/house/store";
import { Header } from "@/components/layout/header";
import { Trap, trapped } from "./trap";

type Choice = { value: string; label: string };

export function Visit({ isDemo }: { isDemo: boolean }) {
  const today = useToday();
  const days = today ? openDays(today) : [];
  // The number, the rooms and the tape come along from the other pages, once somebody has
  // touched them. Samples never do.
  const house = useHouse();
  const number = house.number ?? "";
  const [street, setStreet] = useState("");
  const [other, setOther] = useState("");
  const [chosenDay, setDay] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [tried, setTried] = useState(false);
  const [refusal, setRefusal] = useState("");
  const [done, setDone] = useState(false);
  const [sending, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  const rooms = other ? [other] : (house.rooms ?? []);
  const day = days.includes(chosenDay) ? chosenDay : "";
  const missing = (
    [
      ["number", isNumber(number)],
      ["street", !!street.trim()],
      ["day", !!day],
      ["time", !!time],
      ["name", isName(name)],
      ["phone", isPhone(phone)],
    ] as const
  )
    .filter(([, ok]) => !ok)
    .map(([key]) => key);
  const problem = tried && missing.length ? stillNeed(missing.map((key) => needs[key])) : refusal;

  const slot = !day
    ? time
      ? `Which day, at ${time}?`
      : "Pick a day and a time"
    : time
      ? `${sayFull(day)} at ${time}`
      : `${sayFull(day)}, and a time`;
  const address = [number, street.trim()].filter(Boolean).join(" ");
  const about = rooms.some((r) => findRoom(r) || r === "whole-house")
    ? `about ${roomWords(rooms)}`
    : "to talk it through";

  useEffect(() => {
    if (!done) return;
    window.scrollTo(0, 0);
    result.current?.focus({ preventScroll: true });
  }, [done]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = trapped(e.currentTarget);
    setTried(true);
    setRefusal("");
    if (missing.length) {
      form.current?.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus();
      return;
    }
    start(async () => {
      try {
        const answer = await bookVisit({
          number,
          street,
          rooms,
          staying: house.staying,
          day,
          time,
          name,
          phone,
          website,
        });
        if (answer.ok) {
          setTried(false);
          setDone(true);
        } else setRefusal(answer.message);
      } catch {
        setRefusal("We couldn’t send that. Check your connection and try again.");
      }
    });
  }

  if (done)
    return (
      <>
        <Header />
        <main id="main" className="grid bg-door text-white wide:grid-cols-2">
          <div className="min-w-0 px-gutter pt-[clamp(40px,5vw,80px)] pb-gap wide:pr-[clamp(20px,4vw,64px)]">
            <h1
              ref={result}
              tabIndex={-1}
              className="house text-[clamp(50px,6.4vw,108px)] leading-[0.98] tracking-[-0.035em] wrap-anywhere outline-none"
            >
              {visit.done.title.replace("{name}", name.trim())}
            </h1>
            <p className="mt-7 house text-[clamp(30px,3vw,48px)] leading-[1.1]">{slot}</p>
            <p className="mt-5.5 mb-7.5 max-w-[24em] text-lead">
              {(house.staying.length ? visit.done.nextTaped : visit.done.next)
                .replace("{lead}", site.lead)
                .replace("{address}", address)}
            </p>
            <button type="button" onClick={() => setDone(false)} className="btn-egg">
              {visit.done.change}
            </button>
            <p className="mt-7 max-w-[30em]">{isDemo ? visit.done.demo : visit.done.live}</p>
          </div>
          <div className="relative min-h-[640px] overflow-hidden">
            <Image
              src={images.pinkDoor.src}
              alt={images.pinkDoor.alt}
              fill
              sizes="(width < 961px) 100vw, 55vw"
              className="object-cover object-top"
            />
          </div>
        </main>
      </>
    );

  const choices = (
    key: string,
    items: Choice[],
    on: (value: string) => boolean,
    pick: (value: string) => void,
  ) => (
    <div className="flex min-h-[50px] flex-wrap gap-2.5">
      {items.map((x) => (
        <button
          key={x.value}
          name={key}
          type="button"
          aria-pressed={on(x.value)}
          onClick={() => pick(x.value)}
          className="pick"
        >
          {x.label}
        </button>
      ))}
    </div>
  );
  const q = visit.questions;
  const problemId = "visit-problem";
  const bad = (key: (typeof missing)[number]) => tried && missing.includes(key);

  function pickRoom(slug: string) {
    if (!findRoom(slug)) return setOther(other === slug ? "" : slug);
    const now = other ? [] : rooms;
    setOther("");
    setHouse({
      rooms: allRooms
        .map((r) => r.slug)
        .filter((s) => (s === slug ? !now.includes(s) : now.includes(s))),
    });
  }

  return (
    <div className="bg-egg">
      <Header />
      <main
        id="main"
        className="grid items-start gap-[clamp(40px,6vw,104px)] px-gutter pt-[clamp(28px,3.4vw,56px)] pb-gap wide:grid-cols-2"
      >
        <div className="min-w-0">
          <h1 className="house text-[clamp(46px,5.7vw,106px)] leading-[0.98] tracking-[-0.035em]">
            {visit.title.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[24em] text-lead">{visit.lead}</p>
          <form
            id="visit"
            ref={form}
            onSubmit={submit}
            noValidate
            className="mt-[clamp(38px,4vw,60px)] flex flex-col gap-[clamp(38px,3.8vw,56px)]"
          >
            <Question title={q.where}>
              <div className="flex flex-wrap items-end gap-x-6 gap-y-3 [--n:clamp(84px,9vw,130px)]">
                <div>
                  <NumberBox
                    name="number"
                    value={number}
                    label={visit.number}
                    invalid={bad("number")}
                    describedBy={problemId}
                  />
                </div>
                <label className="block min-w-0 flex-[1_1_240px]">
                  <span className="mb-2 block font-semibold">{visit.street}</span>
                  <input
                    name="street"
                    type="text"
                    autoComplete="address-line1"
                    maxLength={80}
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    aria-invalid={bad("street")}
                    aria-describedby={problemId}
                    className="field"
                  />
                </label>
              </div>
            </Question>
            <Question title={q.rooms}>
              {choices(
                "rooms",
                [
                  ...allRooms.map((r) => ({ value: r.slug, label: r.name.toLowerCase() })),
                  ...visit.others.map((o) => ({ value: o.slug, label: o.name })),
                ],
                (v) => rooms.includes(v),
                pickRoom,
              )}
            </Question>
            <Question title={q.day}>
              {choices(
                "day",
                days.map((d) => ({
                  value: d,
                  label: say(d, { weekday: "short", month: "short", day: "numeric" }),
                })),
                (v) => v === day,
                setDay,
              )}
            </Question>
            <Question title={q.time}>
              {choices(
                "time",
                site.booking.times.map((t) => ({ value: t, label: t })),
                (v) => v === time,
                setTime,
              )}
            </Question>
            <Question title={q.me}>
              <div className="flex flex-wrap gap-4.5">
                <label className="block min-w-0 flex-[1_1_220px]">
                  <span className="mb-2 block font-semibold">{visit.name}</span>
                  <input
                    name="name"
                    type="text"
                    autoComplete="given-name"
                    maxLength={40}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={bad("name")}
                    aria-describedby={problemId}
                    className="field"
                  />
                </label>
                <label className="block min-w-0 flex-[1_1_220px]">
                  <span className="mb-2 block font-semibold">{visit.phone}</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={bad("phone")}
                    aria-describedby={problemId}
                    className="field"
                  />
                </label>
              </div>
              <Link href="/privacy" className="mt-3 inline-block py-2 link">
                {visit.privacy}
              </Link>
            </Question>
            <Trap />
          </form>
        </div>

        <aside aria-label="Your visit" className="min-w-0 wide:sticky wide:top-8">
          <div className="relative h-[clamp(240px,min(30vw,38svh),460px)] overflow-hidden">
            <Image
              src={images.rockingChair.src}
              alt={images.rockingChair.alt}
              fill
              preload
              sizes="(width < 961px) 100vw, 50vw"
              className="object-cover object-[50%_70%]"
            />
          </div>
          <div className="bg-door px-[clamp(22px,2.8vw,44px)] pt-[clamp(26px,2.8vw,44px)] pb-[clamp(30px,3vw,48px)] text-white">
            <div aria-live="polite">
              <p className="min-h-[2.12em] house text-[clamp(32px,3.2vw,52px)] leading-[1.06]">
                {slot}
              </p>
              <p className="mt-3.5 min-h-[2.9em] text-[21px] leading-[1.45] wrap-anywhere">
                {site.lead} comes to {address || "your house"}, {about}.
              </p>
              {house.staying.length > 0 && (
                <p className="mt-2 wrap-anywhere">
                  {visit.staying.replace("{list}", listOf(house.stayingWords))}
                </p>
              )}
            </div>
            <p
              id={problemId}
              role="alert"
              className="mt-3.5 bg-white px-4 py-3 font-bold text-door empty:hidden"
            >
              {problem}
            </p>
            <button type="submit" form="visit" disabled={sending} className="mt-5 btn-egg">
              {sending ? "Sending" : visit.button}
            </button>
            <p className="mt-4">
              Or call{" "}
              <a href={phoneHref} className="underline underline-offset-4">
                {site.contact.phone}
              </a>
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}

function Question({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3.5 house text-ask">{title}</legend>
      {children}
    </fieldset>
  );
}
