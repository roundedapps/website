import { Metadata } from "next";
import { PasswordBitsArticle } from "@/components/site/PasswordBitsArticle";
import { passwordBitsCopy, passwordBitsPath } from "@/content/password-bits";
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
  const copy = passwordBitsCopy[locale];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: localizedPath(locale, passwordBitsPath),
      languages: languageAlternates(passwordBitsPath),
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      siteName: siteConfig.name,
      locale: localeOgTag[locale],
    },
  };
}

export default async function LocalizedPasswordBitsPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  return (
    <PasswordBitsArticle
      copy={passwordBitsCopy[locale]}
      relatedHref={localizedPath(locale, "/accessbox/learn/password-strength")}
    />
  );
}
