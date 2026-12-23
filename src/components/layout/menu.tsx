"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { phoneHref, site, visitHref } from "@/config/site";
import { Wordmark } from "@/components/demo/company";
import { useSwap } from "@/components/motion/use-swap";

/** The full-screen menu on phones and tablets. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const links = useSwap<HTMLElement>(open);
  const close = () => dialog.current?.close();
  const button = "min-h-12 text-[21px] font-semibold";

  return (
    <div className="nav:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        className={button}
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        data-lenis-prevent=""
        onClose={() => setOpen(false)}
        className="menu m-0 h-dvh w-screen overflow-y-auto bg-door text-white"
      >
        <div className="flex min-h-full flex-col px-gutter pt-3 pb-12">
          <div className="flex items-center justify-between gap-6">
            <span className="min-w-0 py-2.5 house text-[34px] leading-[1.1]">
              <Wordmark />
            </span>
            <button type="button" onClick={close} className={button}>
              Close
            </button>
          </div>
          <nav
            ref={links}
            aria-label="Menu"
            className="flex flex-1 flex-col items-start justify-center gap-2 py-6"
          >
            {[{ label: "Home", href: "/" }, ...site.nav].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                className="py-2 house text-[clamp(34px,10.8vw,46px)] leading-[1.1]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div>
            <Link href={visitHref} onClick={close} className="btn-egg">
              {site.booking.label}
            </Link>
            <p className="mt-4.5">
              Or call{" "}
              <a href={phoneHref} className="underline underline-offset-4">
                {site.contact.phone}
              </a>
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
