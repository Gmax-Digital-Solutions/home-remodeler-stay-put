import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { Visit } from "@/components/forms/visit";

export const metadata: Metadata = {
  title: site.booking.label,
  description: "One hour on your porch, no charge. Pick a day and a time. It takes a minute.",
};

export default function VisitPage() {
  if (site.booking.url) redirect(site.booking.url);
  return <Visit isDemo={isDemo} />;
}
