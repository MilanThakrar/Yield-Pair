import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortalScreen } from "@/components/portal";
import { screensIn } from "@/lib/screens";

export function generateStaticParams() {
  return screensIn("borrower").map((screen) => ({ slug: screen.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const screen = screensIn("borrower").find((item) => item.slug === slug);
  return { title: screen?.title ?? "Borrower" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const screen = screensIn("borrower").find((item) => item.slug === slug);
  if (!screen) notFound();
  return <PortalScreen screen={screen} />;
}
