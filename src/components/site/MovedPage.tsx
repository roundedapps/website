import Link from "next/link";

/**
 * Stands in for an article that moved. The site is a static export on shared
 * hosting, so there are no server redirects: a zero-second meta refresh (which
 * React hoists into <head>) does the job without JavaScript, and the link covers
 * anything that ignores it.
 */
export function MovedPage({ to }: { to: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <main className="flex min-h-screen items-center justify-center px-6">
        <Link href={to} className="text-primary hover:underline">
          This page has moved →
        </Link>
      </main>
    </>
  );
}
