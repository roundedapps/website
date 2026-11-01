import type { Metadata } from "next";
import { MovedPage } from "@/components/site/MovedPage";
import { prefixedLocales, type Locale } from "@/lib/i18n";

// Old address, kept so links already shipped in the app keep working.
type Params = { locale: Locale };

export function generateStaticParams(): Params[] {
  return prefixedLocales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export const metadata: Metadata = { robots: { index: false } };

export default async function Moved({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  return <MovedPage to={`/${locale}/accessbox/learn/family-sharing/`} />;
}
