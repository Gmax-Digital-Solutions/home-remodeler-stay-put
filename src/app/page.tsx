import Link from "next/link";
import { isDemo } from "@/config/env";
import { site, visitHref } from "@/config/site";
import { home } from "@/content/home";
import { Fill } from "@/components/demo/company";
import { Keeping } from "@/components/home/keeping";
import { Moving } from "@/components/home/moving";
import { Porch } from "@/components/home/porch";
import { Header } from "@/components/layout/header";
import { Photo, Scene } from "@/components/ui/board";

export default function Home() {
  const { stays, day, close } = home;
  return (
    <>
      <Header />
      <main id="main">
        <Porch>
          {home.scenes.map((s, i) => (
            <Scene
              key={s.image}
              image={s.image}
              side={i % 2 ? "left" : "right"}
              width="wide:w-2/5 wide:max-w-[660px]"
            >
              <h2 className="house text-scene">{s.line}</h2>
              <p className="mt-3">{s.note}</p>
              {s.link && (
                <Link href="/rooms" className="mt-1 inline-block py-2 link">
                  {s.link}
                </Link>
              )}
            </Scene>
          ))}
        </Porch>

        <section id="stays" className="grid bg-tub wide:grid-cols-[1.1fr_1fr]">
          <div className="min-w-0 px-gutter py-gap wide:pr-[clamp(24px,4vw,64px)]">
            <h2 className="house text-section">{stays.title}</h2>
            <p className="mt-5.5 max-w-[25em] text-lead">{stays.lead}</p>
            <Keeping />
          </div>
          <Photo
            image="oakStreet"
            focus="5% 50%"
            sizes="(width < 961px) 150vw, 1100px"
            className="min-h-[clamp(300px,90vw,700px)] max-wide:order-first"
          />
        </section>

        <Moving isDemo={isDemo} />

        <Scene image="dancing" color="egg">
          <h2 className="house text-[clamp(44px,5vw,86px)] leading-[1.03]">{home.dance}</h2>
        </Scene>

        <section id="day" className="grid bg-mist wide:grid-cols-[1fr_1.1fr]">
          <Photo
            image="miterSaw"
            sizes="(width < 961px) 140vw, 1100px"
            className="min-h-[clamp(300px,90vw,700px)]"
          />
          <div className="min-w-0 px-gutter py-gap wide:pl-[clamp(24px,5vw,84px)]">
            <h2 className="house text-section">
              <Fill text={day.title} />
            </h2>
            <p className="mt-5 max-w-[25em] text-lead">{day.lead}</p>
            <dl className="mt-9 grid grid-cols-[4.2em_minmax(0,1fr)] gap-x-3 gap-y-4 wide:grid-cols-[5.6em_minmax(0,1fr)] wide:gap-x-5">
              {day.hours.map(([time, what]) => (
                <div key={time} className="contents">
                  <dt className="house text-[25px] leading-[1.3]">{time}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 max-w-[27em] font-bold">{day.crew}</p>
            <Link href="/living-through-it" className="mt-1 inline-block py-2 link">
              {day.link}
            </Link>
          </div>
        </section>

        <Scene image="rockingChair" color="door">
          <h2 className="house text-[clamp(42px,4.5vw,78px)] leading-[1.04]">{close.title}</h2>
          <p className="mt-4.5 mb-6.5 max-w-[22em] text-lead">{close.text}</p>
          <Link href={visitHref} className="btn-egg">
            {site.booking.label}
          </Link>
        </Scene>
      </main>
    </>
  );
}
