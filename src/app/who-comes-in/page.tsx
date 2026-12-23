import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { crew, peoplePage } from "@/content/people";
import { Header } from "@/components/layout/header";
import { paint, Photo, Scene } from "@/components/ui/board";
import { Closing } from "@/components/ui/closing";

export const metadata: Metadata = {
  title: "Who comes in",
  description: "Meet the crew before they have a key, and check our papers before you call.",
};

export default function PeoplePage() {
  const { key, guests, papers } = peoplePage;
  return (
    <>
      <Header />
      <main id="main">
        <div className="bg-egg px-gutter pt-[clamp(28px,3.4vw,56px)] pb-[clamp(40px,5vw,80px)]">
          <h1 className="max-w-[10em] house text-title tracking-[-0.035em]">{peoplePage.title}</h1>
          <p className="mt-6 max-w-[18em] text-lead">{peoplePage.lead}</p>
        </div>

        <ul className="grid wide:grid-cols-2">
          {crew.map((p, i) => (
            <li key={p.name} className="relative wide:h-[clamp(560px,54vw,960px)]">
              <Photo
                image={p.image}
                first={!i}
                sizes="(width < 961px) 140vw, 85vw"
                className="max-wide:h-[clamp(320px,104vw,820px)] wide:absolute! wide:inset-0"
              />
              {/* Boards meet in the middle, so each row reads as one group. */}
              <div
                className={`relative px-gutter pt-5.5 pb-7 wide:absolute wide:bottom-0 wide:w-[62%] wide:px-[clamp(22px,2.6vw,44px)] wide:pt-[clamp(24px,2.5vw,42px)] wide:pb-[clamp(26px,2.7vw,44px)] ${i % 2 ? "wide:left-0" : "wide:right-0"} ${paint[p.board]}`}
              >
                <h2 className="house text-[clamp(44px,4.6vw,80px)] leading-none">{p.name}</h2>
                <p className="mt-2 max-w-[20em] text-[21px] leading-[1.4] font-bold">{p.job}</p>
                <p className="mt-2 max-w-[20em]">{p.ask}</p>
              </div>
            </li>
          ))}
        </ul>

        <section className="grid items-start gap-x-[clamp(40px,6vw,104px)] gap-y-8 bg-white px-gutter py-gap wide:grid-cols-2">
          <h2 className="house text-section">{key.title}</h2>
          <div className="flex flex-col gap-5">
            <p className="max-w-[25em] text-lead">{key.lead}</p>
            {key.text.map((t) => (
              <p key={t} className="max-w-[32em]">
                {t}
              </p>
            ))}
          </div>
        </section>

        <Scene image="dancing" color="mist" width="wide:w-[46%]">
          <h2 className="house text-[clamp(40px,4.6vw,80px)] leading-[1.03]">{guests.title}</h2>
          <p className="mt-4 max-w-[21em] text-lead">{guests.text}</p>
        </Scene>

        <section className="bg-iron px-gutter py-gap text-white">
          <div className="grid items-start gap-[clamp(40px,6vw,104px)] wide:grid-cols-2">
            <div>
              <h2 className="house text-section">{papers.title}</h2>
              <p className="mt-4.5 max-w-[25em] text-lead">{papers.lead}</p>
            </div>
            <dl className="grid gap-5.5">
              {papers.list.map(([name, text]) => (
                <div key={name}>
                  <dt className="text-[22px] font-bold">{name}</dt>
                  <dd className="mt-0.5">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          {isDemo && <p className="mt-11 max-w-[38em] text-fine text-tub">{papers.sample}</p>}
        </section>
        <Closing {...peoplePage.close} />
      </main>
    </>
  );
}
