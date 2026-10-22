import { Metadata } from "next";
import { PasswordStrengthArticle } from "@/components/site/PasswordStrengthArticle";
import { passwordStrengthCopy, passwordStrengthPath } from "@/content/password-strength";
import { languageAlternates } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

const copy = passwordStrengthCopy.en;

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  alternates: {
    canonical: passwordStrengthPath,
    languages: languageAlternates(passwordStrengthPath),
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    siteName: siteConfig.name,
    locale: "en_US",
  },
};

export default function PasswordStrengthPage() {
  return <PasswordStrengthArticle copy={copy} locale="en" />;
}
