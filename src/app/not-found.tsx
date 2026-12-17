import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-20">
        <p className="text-sm font-medium text-blue">404</p>
        <h1 className="mt-2 text-3xl font-semibold">That page is not on Yield Pair.</h1>
        <p className="mt-3 text-sm text-muted">The screen index lists every route in this demonstration.</p>
        <Link href="/screens" className="mt-6 inline-flex rounded-lg bg-blue px-4 py-3 text-sm font-semibold text-white">
          Screen index
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
