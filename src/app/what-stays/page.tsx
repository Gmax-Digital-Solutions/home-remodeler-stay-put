import type { Metadata } from "next";
import { staysPage } from "@/content/stays";
import { Header } from "@/components/layout/header";
import { Planner } from "@/components/stays/planner";
import { Scene } from "@/components/ui/board";
import { Closing } from "@/components/ui/closing";

export const metadata: Metadata = {
  title: "What stays",
  description: "Tape what you’d hate to lose, and see how we’d protect it while we work.",
};

export default function StaysPage() {
  const { mend, goes } = staysPage;
  return (
    <>
      <Header color="bg-tub" />
      <main id="main">
        <Scene image="oakStreet" color="tub" width="wide:w-[52%]" first>
          <h1 className="house text-[clamp(48px,5.4vw,92px)] leading-[0.98] tracking-[-0.035em]">
            {staysPage.title}
          </h1>
          <p className="mt-5 max-w-[20em] text-lead">{staysPage.lead}</p>
        </Scene>
        <Planner />
        <Scene image="windowMaker" color="egg" width="wide:w-[44%]" focus="50% 34%">
          <h2 className="house text-[clamp(42px,4.5vw,80px)] leading-[1.09]">{mend.title}</h2>
          <p className="mt-4 max-w-[20em] text-lead">{mend.text}</p>
        </Scene>
        <section className="grid items-start gap-[clamp(40px,6vw,104px)] bg-iron px-gutter py-gap text-white wide:grid-cols-2">
          <div>
            <h2 className="house text-section">{goes.title}</h2>
            <p className="mt-5 max-w-[25em] text-lead">{goes.lead}</p>
          </div>
          <div className="flex flex-col gap-6.5">
            {goes.items.map((x) => (
              <div key={x.title}>
                <h3 className="house text-note text-egg">{x.title}</h3>
                <p className="mt-1.5 max-w-[30em]">{x.text}</p>
              </div>
            ))}
          </div>
        </section>
        <Closing {...staysPage.close} />
      </main>
    </>
  );
}
