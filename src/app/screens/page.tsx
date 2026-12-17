import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/marketing";
import { DemoBanner } from "@/components/ui";
import { hrefFor, screens, type Area } from "@/lib/screens";

const labels: Record<Area, string> = {
  public: "Public",
  borrower: "Borrower",
  investor: "Investor",
  commercial: "Commercial lender",
  admin: "Administration",
};

export const metadata = { title: "Screen index" };

export default function Page() {
  const areas: Area[] = ["public", "borrower", "investor", "commercial", "admin"];
  return (
    <>
      <DemoBanner />
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-semibold">100 screens</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">Every route in the register. Administration is listed here for the demonstration and is omitted from the public menu.</p>
        <div className="mt-8 grid gap-8">
          {areas.map((area) => (
            <section key={area}>
              <h2 className="text-lg font-semibold">{labels[area]}</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {screens
                  .filter((screen) => screen.area === area)
                  .map((screen) => (
                    <li key={screen.id}>
                      <Link href={hrefFor(screen)} className="text-sm text-blue hover:underline">
                        {String(screen.id).padStart(3, "0")} · {screen.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
