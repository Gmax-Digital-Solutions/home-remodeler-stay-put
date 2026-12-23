import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { livingPage } from "@/content/living";
import { Header } from "@/components/layout/header";
import { Weeks } from "@/components/living/weeks";
import { Closing } from "@/components/ui/closing";

export const metadata: Metadata = {
  title: "Living through it",
  description:
    "What a remodel is like from the inside, week by week: how loud it gets, where you’ll eat, and the rules we follow.",
};

export default function LivingPage() {
  const { rules, find } = livingPage;
  return (
    <>
      <Header color="bg-mist" />
      <main id="main">
        <div className="bg-mist px-gutter pt-[clamp(28px,3.4vw,56px)] pb-[clamp(40px,5vw,84px)]">
          <h1 className="max-w-[11em] house text-title tracking-[-0.035em]">{livingPage.title}</h1>
          <p className="mt-5.5 max-w-[26em] text-lead">{livingPage.lead}</p>
        </div>
        <Weeks isDemo={isDemo} />
        <section className="bg-white px-gutter py-gap">
          <h2 className="max-w-[11em] house text-section">{rules.title}</h2>
          <dl className="mt-[clamp(32px,4vw,60px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-12 gap-y-7.5">
            {rules.list.map(([rule, text]) => (
              <div key={rule}>
                <dt className="house text-note">{rule}</dt>
                <dd className="mt-1.5 max-w-[24em]">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-[34em] font-bold">{rules.own}</p>
        </section>
        <section className="grid items-start gap-[clamp(40px,6vw,104px)] bg-tub px-gutter py-gap wide:grid-cols-2">
          <div className="min-w-0">
            <h2 className="house text-section">{find.title}</h2>
            <p className="mt-5 max-w-[25em] text-lead">{find.lead}</p>
          </div>
          <ol className="flex flex-col gap-7">
            {find.steps.map(([step, text]) => (
              <li key={step}>
                <h3 className="house text-[clamp(32px,3.2vw,50px)] leading-[1.08]">{step}</h3>
                <p className="mt-1 max-w-[26em] text-[22px] leading-[1.45]">{text}</p>
              </li>
            ))}
          </ol>
        </section>
        <Closing {...livingPage.close} />
      </main>
    </>
  );
}
