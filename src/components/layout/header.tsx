"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { phoneHref, site, visitHref } from "@/config/site";
import { Wordmark } from "@/components/demo/company";
import { Menu } from "./menu";

/** Each page paints its header the colour of the section under it. */
export function Header({ color = "bg-egg" }: { color?: string }) {
  const pathname = usePathname();
  const link =
    "py-3 whitespace-nowrap underline-offset-7 hover:underline hover:decoration-2 aria-[current]:underline aria-[current]:decoration-3";
  const row = "flex items-center gap-[clamp(20px,2.4vw,40px)] max-nav:hidden";
  return (
    <header className={`flex items-center justify-between gap-8 px-gutter py-3 text-iron ${color}`}>
      <Link href="/" className="min-w-0 py-2.5 house text-[34px] leading-[1.1]">
        <Wordmark />
      </Link>
      <nav aria-label="Main" className={row}>
        {site.nav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={pathname === l.href ? "page" : undefined}
            className={`${link} font-medium`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className={row}>
        <a href={phoneHref} className={`${link} font-medium max-xl:hidden`}>
          {site.contact.phone}
        </a>
        <Link
          href={visitHref}
          aria-current={pathname === "/visit" ? "page" : undefined}
          className={`${link} font-bold`}
        >
          {site.booking.label}
        </Link>
      </div>
      <Menu />
    </header>
  );
}
