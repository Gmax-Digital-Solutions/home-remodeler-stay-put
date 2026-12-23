import Link from "next/link";
import { isDemo } from "@/config/env";
import { phoneHref, site, visitHref } from "@/config/site";
import { Address, BigName, DemoNote } from "@/components/demo/company";

export function Footer() {
  const links = [
    ...site.nav,
    { label: site.booking.label, href: visitHref },
    { label: "Privacy", href: "/privacy" },
  ];
  return (
    <footer className="bg-iron px-gutter pt-gap pb-24 text-white wide:pb-12">
      <div className="flex flex-wrap items-end justify-between gap-10">
        <Link href="/" className="block max-w-full min-w-0">
          <BigName />
        </Link>
        <address className="leading-normal not-italic">
          <Address />
          <br />
          {site.contact.hours}
          <br />
          <a href={phoneHref} className="underline underline-offset-4">
            {site.contact.phone}
          </a>
          <br />
          {site.contact.license}
        </address>
      </div>
      <nav aria-label="Footer" className="mt-[clamp(20px,2.4vw,48px)] flex flex-wrap gap-x-7.5">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="py-3 font-medium decoration-2 underline-offset-7 hover:underline"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="mt-6 max-w-[50em] text-fine text-tub">
        {isDemo ? (
          <DemoNote />
        ) : (
          <>
            © {new Date().getFullYear()} {site.name}
          </>
        )}
      </p>
    </footer>
  );
}
