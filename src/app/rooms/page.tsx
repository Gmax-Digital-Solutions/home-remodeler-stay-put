import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { roomsPage } from "@/content/rooms";
import { Fill } from "@/components/demo/company";
import { Header } from "@/components/layout/header";
import { Hall } from "@/components/rooms/hall";
import { Together } from "@/components/rooms/together";
import { Closing } from "@/components/ui/closing";

export const metadata: Metadata = {
  title: "Rooms",
  description:
    "Kitchens, bathrooms, bedrooms, living rooms and porches: what changes, what stays, and how long it takes.",
};

export default function RoomsPage() {
  return (
    <>
      <Header color="bg-white" />
      <main id="main">
        <div className="flex flex-wrap items-end justify-between gap-x-11 gap-y-8.5 bg-white px-gutter pt-[clamp(28px,3.4vw,56px)] pb-[clamp(34px,3.6vw,60px)]">
          <h1 className="house text-hall tracking-[-0.035em]">{roomsPage.title}</h1>
          <p className="max-w-[14.5em] text-lead">
            <Fill text={roomsPage.lead} />
          </p>
        </div>
        <Hall />
        <Together isDemo={isDemo} />
        <Closing {...roomsPage.close} />
      </main>
    </>
  );
}
