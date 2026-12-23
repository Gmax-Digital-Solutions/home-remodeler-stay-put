import Link from "next/link";
import { site, visitHref } from "@/config/site";
import { Fill } from "@/components/demo/company";

/** The last thing before the footer: one sentence, one line, one button. */
export function Closing({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-door px-gutter py-gap text-white">
      <h2 className="house text-close">{title}</h2>
      <p className="mt-5.5 mb-7.5 max-w-[26em] text-lead">
        <Fill text={text} />
      </p>
      <Link href={visitHref} className="btn-egg">
        {site.booking.label}
      </Link>
    </section>
  );
}
