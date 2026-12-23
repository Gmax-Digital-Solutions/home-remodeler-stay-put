"use client";

import { useSyncExternalStore } from "react";
import { HOUSE_KEY } from "@/config/trial";
import { site } from "@/config/site";
import { keeps, sampleKeeps } from "@/content/stays";
import { cleanNumber } from "@/lib/number";
import { OWN_COUNT, OWN_MAX } from "@/lib/limits";
import { roomSlugs } from "@/lib/work";

/**
 * What a visitor has told us about their house: its number, what stays, and which rooms.
 * It follows them from page to page in their browser tab and is sent only if they book.
 * null means they haven't touched it, so the page shows a sample instead.
 */
export type House = {
  number: string | null;
  keep: string[] | null;
  own: string[];
  rooms: string[] | null;
  /** The number on show while the first page counts up the street. Never saved. */
  walking: string | null;
};

const empty: House = { number: null, keep: null, own: [], rooms: null, walking: null };
let current = empty;
let loaded = false;
const listeners = new Set<() => void>();

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v) => typeof v === "string") : [];
const only = (allowed: string[], value: unknown) =>
  Array.isArray(value) ? allowed.filter((slug) => value.includes(slug)) : null;

/** Anything in storage may be old or edited, so only what still makes sense is kept. */
export function readHouse(raw: Record<string, unknown>): House {
  const own = strings(raw.own).map((s) => s.trim().slice(0, OWN_MAX));
  return {
    number: typeof raw.number === "string" ? cleanNumber(raw.number) : null,
    keep: only(
      keeps.map((k) => k.slug),
      raw.keep,
    ),
    own: [...new Set(own)].filter(Boolean).slice(0, OWN_COUNT),
    rooms: only(roomSlugs, raw.rooms),
    walking: null,
  };
}

function load() {
  if (loaded) return;
  loaded = true;
  try {
    current = readHouse(JSON.parse(sessionStorage.getItem(HOUSE_KEY) ?? "{}") ?? {});
  } catch {
    // Storage can be blocked, for example inside a frame. Everything still works until a reload.
  }
}

export function setHouse(change: Partial<House>) {
  load();
  current = { ...current, ...change };
  const { number, keep, own, rooms } = current;
  try {
    sessionStorage.setItem(HOUSE_KEY, JSON.stringify({ number, keep, own, rooms }));
  } catch {}
  listeners.forEach((tell) => tell());
}

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => listeners.delete(tell);
};

export function getHouse() {
  load();
  return current;
}

export function useHouse() {
  const house = useSyncExternalStore(subscribe, getHouse, () => empty);
  const number = house.number ?? site.sampleNumber;
  const kept = house.keep ?? sampleKeeps;
  const chosen = keeps.filter((k) => house.keep?.includes(k.slug));
  return {
    ...house,
    /** What the number plate shows right now. */
    shown: house.walking ?? number,
    /** The number inside a sentence. */
    at: number || "your place",
    kept,
    /** What they taped themselves. Empty until they touch the list, so samples are never sent. */
    staying: [...chosen.map((k) => k.name), ...house.own],
    /** The same list, worded for the middle of a sentence. */
    stayingWords: [...chosen.map((k) => k.short), ...house.own],
  };
}

const flip = (list: string[], slug: string) =>
  list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];

export const flipKeep = (slug: string) =>
  setHouse({ keep: flip(getHouse().keep ?? sampleKeeps, slug) });
export const addOwn = (text: string) => {
  const own = text.replace(/\s+/g, " ").trim().slice(0, OWN_MAX);
  const list = getHouse().own;
  if (own && !list.includes(own) && list.length < OWN_COUNT) setHouse({ own: [...list, own] });
};
export const dropOwn = (text: string) =>
  setHouse({ own: getHouse().own.filter((o) => o !== text) });
export const flipRoom = (slug: string, from: string[]) =>
  setHouse({ rooms: roomSlugs.filter((s) => flip(from, slug).includes(s)) });
