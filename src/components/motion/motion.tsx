"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

/**
 * Painted boards slide out from the edge they are fixed to. Add data-m="board" or
 * data-m="board-right" to an element to use one. Each waits, paused at its first frame,
 * until it is well into view, plays once, and leaves nothing behind.
 */
const slide = (start: string) => (el: HTMLElement) =>
  gsap.fromTo(
    el,
    { clipPath: start },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.9,
      ease: "power3.out",
      clearProps: "clipPath",
      paused: true,
    },
  );
const kinds: Record<string, (el: HTMLElement) => gsap.core.Animation> = {
  board: slide("inset(0% 100% 0% 0%)"),
  "board-right": slide("inset(0% 0% 0% 100%)"),
};

export function Motion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const waiting = new Map<Element, gsap.core.Animation>();
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
            if (!isIntersecting && boundingClientRect.top > 0) return;
            waiting.get(target)?.play();
            observer.unobserve(target);
          }),
        { rootMargin: "0px 0px -12% 0px" },
      );
      document.querySelectorAll<HTMLElement>("[data-m]").forEach((el) => {
        const make = kinds[el.dataset.m ?? ""];
        if (!make) return;
        // Paused animations are drawn at their first frame, so nothing jumps.
        waiting.set(el, make(el).progress(0.0001).pause());
        observer.observe(el);
      });
      return () => observer.disconnect();
    });

    // From here on nothing waits for the script.
    document.documentElement.classList.remove("motion");
    return () => media.revert();
  }, [pathname]);

  return null;
}
