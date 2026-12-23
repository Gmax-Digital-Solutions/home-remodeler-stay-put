import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { images } from "@/config/images";
import { palettes, type Palette } from "@/config/palettes";
import { site } from "@/config/site";
import { livingPage, noises, weeks } from "@/content/living";
import { home } from "@/content/home";
import { findRoom, rooms, roomsPage } from "@/content/rooms";
import { keeps, sampleKeeps } from "@/content/stays";
import { readHouse } from "@/components/house/store";
import { isNumber, listOf } from "@/lib/checks";
import { add, isDay, say, sayFull, todayIn } from "@/lib/dates";
import { visitSchema } from "@/lib/forms";
import { cleanNumber, fit, walkTo } from "@/lib/number";
import { roomWords } from "@/lib/room-words";
import { openDays } from "@/lib/visits";
import { moving, together, usd } from "@/lib/work";

const light = (hex: string) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: string, b: string) => {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe("colours", () => {
  type Colour = Exclude<keyof Palette, "label"> | "white";
  // The last number is the least contrast allowed: 4.5 for reading text, 3 for shapes.
  const pairs: [Colour, Colour, number][] = [
    ["iron", "white", 4.5],
    ["iron", "egg", 4.5],
    ["iron", "eggLight", 4.5],
    ["iron", "tub", 4.5],
    ["iron", "mist", 4.5],
    ["white", "door", 4.5],
    ["white", "doorDark", 4.5],
    ["doorDark", "egg", 3],
    ["egg", "iron", 4.5],
    ["tub", "iron", 4.5],
  ];
  for (const p of Object.values(palettes))
    it.each(pairs)(`${p.label}: %s on %s is readable`, (a, b, least) => {
      const hex = (k: Colour) => (k === "white" ? "#FFFFFF" : p[k]);
      expect(contrast(hex(a), hex(b))).toBeGreaterThanOrEqual(least);
    });
});

describe("photos", () => {
  it.each(Object.values(images))("$src exists", ({ src }) =>
    expect(existsSync(`public${src}`)).toBe(true),
  );
});

describe("the house number", () => {
  it("has a sample that works", () => expect(isNumber(site.sampleNumber)).toBe(true));
  it("keeps digits and nothing else", () => {
    expect(cleanNumber("a4 1b2")).toBe("412");
    expect(cleanNumber("1234567")).toBe("12345");
    expect(cleanNumber("no")).toBe("");
  });
  it("gets smaller as it gets longer, and never overflows its plate", () => {
    expect(fit("7").size).toBe(1);
    for (const n of ["7", "88", "888", "8888", "88888", "00000", ""]) {
      const { size, width } = fit(n);
      expect(width * size).toBeLessThan(3);
    }
  });
  it("walks up one side of the street and stops at the house", () => {
    expect(walkTo("1027").at(0)).toBe("1009");
    expect(walkTo("1027").at(-1)).toBe("1027");
    expect(walkTo("12")).toEqual(["10", "12"]);
    expect(walkTo("1")).toEqual(["1"]);
  });
});

describe("what a visitor told us", () => {
  it("starts with nothing, so samples are never mistaken for answers", () =>
    expect(readHouse({})).toEqual({
      number: null,
      keep: null,
      own: [],
      rooms: null,
      walking: null,
    }));
  it("ignores anything odd in storage", () =>
    expect(
      readHouse({
        number: "12<b>",
        keep: ["oak", "moat", 7],
        own: [" the swing ", "the swing", "", 4, "x".repeat(90)],
        rooms: ["porch", "dungeon", "kitchen"],
        walking: "1009",
      }),
    ).toEqual({
      number: "12",
      keep: ["oak"],
      own: ["the swing", "x".repeat(60)],
      rooms: ["kitchen", "porch"],
      walking: null,
    }));
});

describe("dates", () => {
  it("uses the clock in Florida, not the server’s", () => {
    expect(todayIn(new Date("2026-12-24T03:30:00Z"))).toBe("2026-12-23");
    expect(todayIn(new Date("2026-07-24T04:30:00Z"))).toBe("2026-07-24");
  });
  it.each(["", "2027-02-30", "2027-13-01", "27/03/2027", null, 7])("knows %s isn’t a day", (v) =>
    expect(isDay(v)).toBe(false),
  );
  it("says them the way people do", () => {
    expect(say("2027-03-27")).toBe("March 27");
    expect(sayFull("2027-01-04")).toBe("Monday, January\u00a04");
  });
  it("skips Sundays and holidays", () =>
    expect(openDays("2026-12-23")).toEqual([
      "2026-12-26",
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2027-01-02",
      "2027-01-04",
    ]));
  it("always offers a full set", () => {
    for (let i = 0; i < 400; i++)
      expect(openDays(add("2026-12-23", i))).toHaveLength(site.booking.choices);
  });
});

describe("rooms", () => {
  it("take less time together than apart", () => {
    expect(together(["kitchen", "bathroom"])).toEqual({ weeks: 11, apart: 14, from: 70000 });
    expect(together(["porch"])).toEqual({ weeks: 3, apart: 3, from: 14000 });
    expect(together([])).toEqual({ weeks: 0, apart: 0, from: 0 });
    const all = together(rooms.map((r) => r.slug));
    expect(all.weeks).toBeLessThan(all.apart);
  });
  it("read as a sentence", () => {
    expect(roomWords(["kitchen", "living-room", "porch"])).toBe(
      "the kitchen, living room and porch",
    );
    expect(roomWords(["whole-house"])).toBe("the whole house");
    expect(roomWords(["not-sure"])).toBe("not sure yet");
    expect(roomWords([])).toBe("not sure yet");
  });
  it("agree with the weeks named on the home page", () => {
    const words = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
    const named = [findRoom("kitchen"), findRoom("bathroom"), findRoom("living-room")];
    home.scenes.forEach((s, i) => expect(s.note).toContain(`${words[named[i]!.weeks]} weeks`));
    expect(weeks).toHaveLength(findRoom("kitchen")!.weeks);
  });
  it("only tape samples that exist", () => {
    for (const slug of roomsPage.together.sample) expect(findRoom(slug)).toBeDefined();
    for (const slug of sampleKeeps) expect(keeps.map((k) => k.slug)).toContain(slug);
  });
});

describe("what leaving costs", () => {
  it("adds up", () => {
    const { rows, total, buys } = moving(420000);
    expect(rows.map((r) => r.cost)).toEqual([23100, 10500, 3800]);
    expect(usd(total)).toBe("$37,400");
    expect(buys).toBe("a bathroom and a screened porch");
  });
  it("never says the money buys more than it does", () => {
    const price = (...s: string[]) => together(s).from;
    const real: Record<string, number> = {
      "most of a bathroom": 0,
      "a new bathroom": price("bathroom"),
      "a bathroom and a screened porch": price("bathroom", "porch"),
      "a kitchen": price("kitchen"),
      "a kitchen and a bathroom": price("kitchen", "bathroom"),
    };
    const { least, most, step } = home.moving.price;
    for (let v = least; v <= most; v += step) {
      const { total, buys } = moving(v);
      expect(real[buys]).toBeDefined();
      expect(real[buys]).toBeLessThanOrEqual(total);
    }
  });
});

describe("week by week", () => {
  it("has a word for every level of noise, and louder is bigger", () => {
    for (const w of weeks) expect(noises[w.noise - 1]).toBeDefined();
    const sizes = noises.map((n) => n.size);
    expect(sizes).toEqual(sizes.toSorted((a, b) => a - b));
  });
  it("opens on a real week", () => {
    expect(weeks[livingPage.start - 1]).toBeDefined();
    expect(livingPage.finished).toBeLessThanOrEqual(weeks.length);
  });
});

describe("the porch visit", () => {
  const good = {
    number: "88",
    street: "Laurel Street",
    rooms: ["kitchen", "porch"],
    staying: ["The oak", "The swing Dad hung"],
    day: openDays(todayIn())[0],
    time: site.booking.times[0],
    name: "Ana",
    phone: "(904) 555-0144",
  };
  const ok = (change = {}) => visitSchema.safeParse({ ...good, ...change }).success;

  it.each(["(904) 555-0144", "+1 904 555 0144", "9045550144"])("accepts %s", (phone) =>
    expect(ok({ phone })).toBe(true),
  );
  it("doesn’t mind no rooms and no tape", () => expect(ok({ rooms: [], staying: [] })).toBe(true));
  it("takes everything a visitor could possibly tape", () =>
    expect(
      ok({
        staying: [...keeps.map((k) => k.name), ...Array.from({ length: 12 }, (_, i) => `${i}`)],
      }),
    ).toBe(true));
  it.each([
    ["no house number", { number: "" }],
    ["a number with letters", { number: "12b" }],
    ["no street", { street: " " }],
    ["a room we don’t do", { rooms: ["dungeon"] }],
    ["too much tape", { staying: Array(40).fill("x") }],
    ["no day", { day: "" }],
    ["a Sunday", { day: "2027-01-03" }],
    ["a time we don’t offer", { time: "3:00 am" }],
    ["no name", { name: " " }],
    ["a very long name", { name: "a".repeat(41) }],
    ["a short number", { phone: "555-0144" }],
  ])("refuses %s", (_, change) => expect(ok(change)).toBe(false));
  it("lists what’s missing in plain words", () =>
    expect(listOf(["a day", "a time", "your first name"])).toBe(
      "a day, a time and your first name",
    ));
});
