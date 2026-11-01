import { Metadata } from "next";
import { PwnedPasswordsArticle } from "@/components/site/PwnedPasswordsArticle";
import { pwnedPasswordsCopy, pwnedPasswordsPath } from "@/content/pwned-passwords";
import {
  languageAlternates,
  localeOgTag,
  localizedPath,
  prefixedLocales,
  type Locale,
} from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

type Params = { locale: Locale };

export function generateStaticParams(): Params[] {
  return prefixedLocales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = pwnedPasswordsCopy[locale];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: localizedPath(locale, pwnedPasswordsPath),
      languages: languageAlternates(pwnedPasswordsPath),
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      siteName: siteConfig.name,
      locale: localeOgTag[locale],
    },
  };
}

export default async function LocalizedPwnedPasswordsPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  return <PwnedPasswordsArticle copy={pwnedPasswordsCopy[locale]} />;
}
