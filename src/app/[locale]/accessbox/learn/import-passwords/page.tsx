import { Metadata } from "next";
import { ImportPasswordsArticle } from "@/components/site/ImportPasswordsArticle";
import { importPasswordsCopy, importPasswordsPath } from "@/content/import-passwords";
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
  const copy = importPasswordsCopy[locale];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: localizedPath(locale, importPasswordsPath),
      languages: languageAlternates(importPasswordsPath),
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      siteName: siteConfig.name,
      locale: localeOgTag[locale],
    },
  };
}

export default async function LocalizedImportPasswordsPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  return <ImportPasswordsArticle copy={importPasswordsCopy[locale]} />;
}
