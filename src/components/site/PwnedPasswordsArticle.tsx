import Link from "next/link";
import { NavBar } from "@/components/site/NavBar";
import { Footer } from "@/components/site/Footer";
import { appConfig, siteConfig } from "@/lib/site";
import type { PwnedPasswordsCopy } from "@/content/pwned-passwords";

export function PwnedPasswordsArticle({ copy }: { copy: PwnedPasswordsCopy }) {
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
            {copy.sections.map((section) => (
              <div key={section.question} className="py-10">
                <h2 className="mb-4 text-xl font-semibold">
                  {section.question}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {section.answer}
                </p>
              </div>
            ))}
          </div>

          {/* Privacy callout */}
          <div className="mt-12 rounded-2xl border border-border/50 bg-card/50 p-8">
            <h3 className="text-base font-semibold">
              {copy.privacyCallout.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {copy.privacyCallout.body}
            </p>
          </div>

          {/* CTA — check email on HIBP */}
          <div className="mt-12 rounded-2xl border border-border/50 bg-card/30 p-8">
            <h3 className="text-base font-semibold">{copy.hibp.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {copy.hibp.body}
            </p>
            <a
              href="https://haveibeenpwned.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {copy.hibp.button}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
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
