import Link from "next/link";
import { Header } from "@/components/layout/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="bg-door px-gutter py-gap text-white">
        <h1 className="max-w-[8em] house text-title tracking-[-0.035em]">Nobody by that number.</h1>
        <p className="mt-6 mb-8 max-w-[24em] text-lead">
          The link may be old, or a digit off. The front door is this way.
        </p>
        <Link href="/" className="btn-egg">
          Back to the porch
        </Link>
      </main>
    </>
  );
}
