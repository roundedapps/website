import { Metadata } from "next";
import { PasswordStrengthArticle } from "@/components/site/PasswordStrengthArticle";
import { passwordStrengthCopy, passwordStrengthPath } from "@/content/password-strength";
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
  const copy = passwordStrengthCopy[locale];

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: localizedPath(locale, passwordStrengthPath),
      languages: languageAlternates(passwordStrengthPath),
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      siteName: siteConfig.name,
      locale: localeOgTag[locale],
    },
  };
}

export default async function LocalizedPasswordStrengthPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale } = await params;
  return <PasswordStrengthArticle copy={passwordStrengthCopy[locale]} locale={locale} />;
}
