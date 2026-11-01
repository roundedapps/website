import Link from "next/link";
import { NavBar } from "@/components/site/NavBar";
import { Footer } from "@/components/site/Footer";
import { appConfig, siteConfig } from "@/lib/site";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { PasswordStrengthCopy } from "@/content/password-strength";

type SectionCopy = PasswordStrengthCopy["sectionsBeforeTable"][number];

function Section({ section, locale }: { section: SectionCopy; locale: Locale }) {
  return (
    <div className="py-10">
      <h2 className="mb-4 text-xl font-semibold">{section.question}</h2>
      <div className="space-y-4">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
      {section.link && (
        <Link
          href={localizedPath(locale, section.link.href)}
          className="mt-6 inline-block text-sm font-medium text-primary hover:underline"
        >
          {section.link.label}
        </Link>
      )}
    </div>
  );
}

export function PasswordStrengthArticle({
  copy,
  locale,
}: {
  copy: PasswordStrengthCopy;
  locale: Locale;
}) {
  const { crackTimes } = copy;

  return (
    <>
      <NavBar />
      <main className="min-h-screen px-6 pb-24 pt-32">
        <div className="mx-auto max-w-2xl">

          {/* Header */}
          <div className="mb-16">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              {appConfig.accessbox.name} · {copy.eyebrow}
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">{copy.intro}</p>
          </div>

          {/* Sections */}
          <div className="space-y-0 divide-y divide-border/50">
            {copy.sectionsBeforeTable.map((section) => (
              <Section key={section.question} section={section} locale={locale} />
            ))}

            {/* How long would it take? */}
            <div className="py-10">
              <h2 className="mb-4 text-xl font-semibold">{crackTimes.question}</h2>
              <div className="space-y-4">
                {crackTimes.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl border border-border/50">
                <table className="w-full text-left text-sm">
                  <thead className="bg-card/50">
                    <tr>
                      {crackTimes.headings.map((heading) => (
                        <th key={heading} scope="col" className="px-4 py-3 font-semibold">
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {crackTimes.rows.map(([characters, careless, careful]) => (
                      <tr key={characters}>
                        <th scope="row" className="px-4 py-3 font-medium">
                          {crackTimes.rowLabel.replace("{n}", String(characters))}
                        </th>
                        <td className="px-4 py-3 font-medium">{careless}</td>
                        <td className="px-4 py-3 text-muted-foreground">{careful}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                {crackTimes.footnote}
              </p>
            </div>

            {copy.sectionsAfterTable.map((section) => (
              <Section key={section.question} section={section} locale={locale} />
            ))}
          </div>

          {/* Footer nav */}
          <div className="mt-16 flex items-center justify-between border-t border-border/50 pt-8 text-sm text-muted-foreground">
            <Link
              href="/accessbox"
              className="transition-colors hover:text-foreground"
            >
              {copy.backLink}
            </Link>
            <Link
              href={`mailto:${siteConfig.supportEmail}`}
              className="transition-colors hover:text-foreground"
            >
              {copy.contactLink}
            </Link>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
