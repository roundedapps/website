import Link from "next/link";
import { NavBar } from "@/components/site/NavBar";
import { Footer } from "@/components/site/Footer";
import { appConfig, siteConfig } from "@/lib/site";
import type { PasswordBitsCopy } from "@/content/password-bits";

function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-muted-foreground leading-relaxed">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function Table({ headings, rows }: { headings: string[]; rows: (string | number)[][] }) {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-border/50">
      <table className="w-full text-left text-sm">
        <thead className="bg-card/50">
          <tr>
            {headings.map((heading) => (
              <th key={heading} scope="col" className="px-4 py-3 font-semibold">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50">
          {rows.map(([first, ...rest]) => (
            <tr key={String(first)}>
              <th scope="row" className="px-4 py-3 font-medium">
                {first}
              </th>
              {rest.map((cell, index) => (
                <td
                  key={index}
                  className={
                    index === rest.length - 1
                      ? "px-4 py-3 text-muted-foreground"
                      : "px-4 py-3 font-medium"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PasswordBitsArticle({
  copy,
  relatedHref,
}: {
  copy: PasswordBitsCopy;
  relatedHref: string;
}) {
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

          <div className="space-y-0 divide-y divide-border/50">
            <div className="py-10">
              <h2 className="mb-4 text-xl font-semibold">
                {copy.whatIsABit.question}
              </h2>
              <Paragraphs paragraphs={copy.whatIsABit.paragraphs} />
              <Table
                headings={[
                  copy.whatIsABit.table.bitsHeading,
                  copy.whatIsABit.table.countHeading,
                ]}
                rows={copy.whatIsABit.table.rows}
              />
            </div>

            <div className="py-10">
              <h2 className="mb-4 text-xl font-semibold">
                {copy.bigDifference.question}
              </h2>
              <Paragraphs paragraphs={copy.bigDifference.paragraphs} />
            </div>

            <div className="py-10">
              <h2 className="mb-4 text-xl font-semibold">{copy.levels.question}</h2>
              <Table
                headings={[
                  copy.levels.table.levelHeading,
                  copy.levels.table.bitsHeading,
                  copy.levels.table.countHeading,
                ]}
                rows={copy.levels.table.rows}
              />
              <p className="mt-6 text-muted-foreground leading-relaxed">
                {copy.levels.note}
              </p>
            </div>

            {copy.sections.map((section) => (
              <div key={section.question} className="py-10">
                <h2 className="mb-4 text-xl font-semibold">{section.question}</h2>
                <Paragraphs paragraphs={section.paragraphs} />
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href={relatedHref}
              className="text-sm font-medium text-primary hover:underline"
            >
              {copy.relatedLink}
            </Link>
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
