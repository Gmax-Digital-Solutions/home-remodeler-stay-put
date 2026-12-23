"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { images } from "@/config/images";
import { site, visitHref } from "@/config/site";
import { home } from "@/content/home";
import { walkTo } from "@/lib/number";
import { Fill } from "@/components/demo/company";
import { NumberBox } from "@/components/house/number-box";
import { getHouse, setHouse, useHouse } from "@/components/house/store";

/**
 * The first screen, and the rooms that go by behind it. The number plate is sticky for the
 * whole of this block, so scrolling changes everything except the address.
 */
export function Porch({ children }: { children: React.ReactNode }) {
  const { shown } = useHouse();
  const words = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLDivElement>(null);
  const [free, setFree] = useState(false);
  useWalk();

  // While the headline passes under the number the plate stays wide enough to cover it.
  // After that it draws in to fit the number.
  useEffect(() => {
    const measure = () => {
      if (!words.current || !plate.current) return;
      const past =
        words.current.getBoundingClientRect().bottom <= plate.current.offsetHeight + 4 &&
        window.scrollY > 0;
      setFree(past);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div className="relative">
      {/* As tall as the whole block, so the plate lets go exactly where the rooms end. */}
      <div className="pointer-events-none absolute inset-0 z-2">
        <div ref={plate} className="plate" data-free={free || undefined}>
          <NumberBox value={shown} label={home.numberLabel} className="walks" />
        </div>
      </div>
      <section className="grid bg-egg wide:grid-cols-2">
        <div
          ref={words}
          className="px-gutter pt-[calc(var(--plate)+clamp(16px,2vw,38px))] pb-10 wide:pr-[clamp(18px,2vw,32px)] wide:pb-7"
        >
          <h1 className="house text-[clamp(38px,min(4.05vw,7.2svh),80px)] leading-[1.06] max-wide:text-[clamp(38px,10.6vw,72px)]">
            {home.title.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-4.5 mb-5.5 max-w-[23em] text-lead">
            <Fill text={home.lead} />
          </p>
          <Link href={visitHref} className="btn-door">
            {site.booking.label}
          </Link>
        </div>
        <div className="@container relative aspect-[1400/1712] overflow-hidden bg-iron">
          <Image
            src={images.pinkDoor.src}
            alt={images.pinkDoor.alt}
            fill
            preload
            sizes="(width < 961px) 100vw, 50vw"
            className="object-cover"
          />
          <NumberOnNail number={shown} />
        </div>
      </section>
      {children}
    </div>
  );
}

/** Counts up the street to the house, once, for visitors who haven't typed a number. */
function useWalk() {
  useLayoutEffect(() => {
    if (getHouse().number !== null) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const street = walkTo(site.sampleNumber);
    let i = 0;
    setHouse({ walking: street[0] });
    const timer = setInterval(() => {
      // Somebody clicked the number, so stop there.
      if (getHouse().walking === null) return clearInterval(timer);
      i += 1;
      if (i < street.length) return setHouse({ walking: street[i] });
      clearInterval(timer);
      setHouse({ walking: null });
    }, 170);
    return () => {
      clearInterval(timer);
      setHouse({ walking: null });
    };
  }, []);
}

/** The number over the door. It swings once on its nail when it changes. */
function NumberOnNail({ number }: { number: string }) {
  const nail = useRef<HTMLSpanElement>(null);
  const last = useRef(number);
  const { walking } = useHouse();

  useEffect(() => {
    if (last.current === number || walking) return;
    last.current = number;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        nail.current,
        { rotation: -7 },
        { rotation: 0, duration: 0.9, ease: "elastic.out(1.1, 0.35)", clearProps: "transform" },
      );
    });
    return () => media.revert();
  }, [number, walking]);

  return (
    <p
      aria-hidden="true"
      className="walks absolute inset-x-0 top-[4.5%] text-center font-house text-[7.6cqw] leading-none font-bold text-[#161616]"
    >
      <span
        ref={nail}
        className="inline-block origin-top [text-shadow:.02em_.035em_.03em_rgb(40_20_10/.45)]"
      >
        {number}
      </span>
    </p>
  );
}
