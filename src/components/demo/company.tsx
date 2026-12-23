"use client";

import { site } from "@/config/site";
import { useHouse } from "@/components/house/store";
import { useTrial } from "./store";

/** The company's name and city. In the demo, a visitor can swap in their own. */
export function useNames() {
  const trial = useTrial();
  const company = trial.company.trim() || site.name;
  const city = trial.city.trim() || site.contact.city;
  return { company, city, renamed: !!trial.company.trim() };
}

/** A sentence from src/content with {at}, {company}, {city}, {phone} and {lead} filled in. */
export function Fill({ text }: { text: string }) {
  const { company, city } = useNames();
  const { at } = useHouse();
  return text
    .replaceAll("{at}", at)
    .replaceAll("{company}", company)
    .replaceAll("{city}", city)
    .replaceAll("{phone}", site.contact.phone)
    .replaceAll("{lead}", site.lead);
}

/** The logo: the name in the house lettering. */
export function Wordmark() {
  return useNames().company;
}

/** The name as big as the footer allows. Long names get smaller, then wrap. */
export function BigName() {
  const { company } = useNames();
  const scale = Math.max(0.42, Math.min(1, 8.6 / company.length));
  return (
    <span
      className={`block pb-[0.12em] house text-[calc(var(--big-name)*var(--scale))] leading-[0.95] tracking-[-0.035em] ${scale === 1 ? "whitespace-nowrap" : ""}`}
      style={{ "--scale": scale } as React.CSSProperties}
    >
      {company}
    </span>
  );
}

export function Address() {
  const { city } = useNames();
  return `${site.contact.street}, ${city}, ${site.contact.state}`;
}

export function DemoNote() {
  const { company, renamed } = useNames();
  const photos = "The rooms and people are stock photos, not finished jobs or real customers.";
  return renamed
    ? `Demo site by ${site.agency.name}, previewed as ${company}. The prices, rates, timings and promises are samples. ${photos}`
    : `Concept site by ${site.agency.name}. ${site.name} is a made-up remodeler, and its prices, rates and timings are samples. ${photos}`;
}
