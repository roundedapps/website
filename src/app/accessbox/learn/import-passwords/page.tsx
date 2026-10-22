import { Metadata } from "next";
import { ImportPasswordsArticle } from "@/components/site/ImportPasswordsArticle";
import { importPasswordsCopy, importPasswordsPath } from "@/content/import-passwords";
import { languageAlternates } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

const copy = importPasswordsCopy.en;

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  alternates: {
    canonical: importPasswordsPath,
    languages: languageAlternates(importPasswordsPath),
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    siteName: siteConfig.name,
    locale: "en_US",
  },
};

export default function ImportPasswordsPage() {
  return <ImportPasswordsArticle copy={copy} />;
}
