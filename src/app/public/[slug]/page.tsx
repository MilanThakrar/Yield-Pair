import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicScreen } from "@/components/marketing";
import { screensIn } from "@/lib/screens";

export function generateStaticParams() {
  return screensIn("public").map((screen) => ({ slug: screen.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const screen = screensIn("public").find((item) => item.slug === slug);
  return { title: screen?.title ?? "Yield Pair" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!screensIn("public").some((screen) => screen.slug === slug)) notFound();
  return <PublicScreen slug={slug} />;
}
