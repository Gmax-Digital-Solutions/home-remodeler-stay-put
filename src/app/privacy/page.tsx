import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { privacy } from "@/content/privacy";
import { Fill } from "@/components/demo/company";
import { Header } from "@/components/layout/header";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this site asks for, who sees it, and how to have it deleted.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header color="bg-mist" />
      <main id="main" className="bg-mist px-gutter pt-[clamp(28px,3.4vw,56px)] pb-gap">
        <h1 className="max-w-[9em] house text-title tracking-[-0.035em]">{privacy.title}</h1>
        <div className="mt-[clamp(40px,4.6vw,72px)] grid gap-8">
          {privacy.items.map(([title, text]) => (
            <section key={title}>
              <h2 className="house text-note">{title}</h2>
              <p className="mt-1.5 max-w-[34em] text-[21px] leading-[1.45]">
                <Fill text={text} />
              </p>
            </section>
          ))}
        </div>
        {isDemo && <p className="mt-11 max-w-[36em]">{privacy.sample}</p>}
      </main>
    </>
  );
}
