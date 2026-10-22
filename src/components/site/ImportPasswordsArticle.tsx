import Link from "next/link";
import { NavBar } from "@/components/site/NavBar";
import { Footer } from "@/components/site/Footer";
import { appConfig, siteConfig } from "@/lib/site";
import type { ImportPasswordsCopy } from "@/content/import-passwords";

export function ImportPasswordsArticle({ copy }: { copy: ImportPasswordsCopy }) {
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

          {/* Steps */}
          <div className="space-y-0 divide-y divide-border/50">
            {copy.steps.map((step) => (
              <div key={step.question} className="py-10">
                <h2 className="mb-4 text-xl font-semibold">
                  {step.question}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {step.answer}
                </p>
              </div>
            ))}
          </div>

          {/* What gets imported */}
          <div className="mt-12 rounded-2xl border border-border/50 bg-card/50 p-8">
            <h3 className="text-base font-semibold">
              {copy.whatGetsImported.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {copy.whatGetsImported.body}
            </p>
          </div>

          {/* Privacy callout */}
          <div className="mt-12 rounded-2xl border border-border/50 bg-card/30 p-8">
            <h3 className="text-base font-semibold">
              {copy.privacyCallout.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {copy.privacyCallout.body}
            </p>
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
