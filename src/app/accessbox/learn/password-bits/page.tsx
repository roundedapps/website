import { Metadata } from "next";
import { PasswordBitsArticle } from "@/components/site/PasswordBitsArticle";
import { passwordBitsCopy, passwordBitsPath } from "@/content/password-bits";
import { languageAlternates } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

const copy = passwordBitsCopy.en;

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  alternates: {
    canonical: passwordBitsPath,
    languages: languageAlternates(passwordBitsPath),
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    siteName: siteConfig.name,
    locale: "en_US",
  },
};

export default function PasswordBitsPage() {
  return (
    <PasswordBitsArticle
      copy={copy}
      relatedHref="/accessbox/learn/password-strength"
    />
  );
}
