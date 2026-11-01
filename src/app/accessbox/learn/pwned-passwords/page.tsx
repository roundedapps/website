import { Metadata } from "next";
import { PwnedPasswordsArticle } from "@/components/site/PwnedPasswordsArticle";
import { pwnedPasswordsCopy, pwnedPasswordsPath } from "@/content/pwned-passwords";
import { languageAlternates } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

const copy = pwnedPasswordsCopy.en;

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  alternates: {
    canonical: pwnedPasswordsPath,
    languages: languageAlternates(pwnedPasswordsPath),
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    siteName: siteConfig.name,
    locale: "en_US",
  },
};

export default function PwnedPasswordsPage() {
  return <PwnedPasswordsArticle copy={copy} />;
}
