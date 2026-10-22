import type { Metadata } from "next";
import { MovedPage } from "@/components/site/MovedPage";

// Old address, kept so links already shipped in the app keep working.
export const metadata: Metadata = { robots: { index: false } };

export default function Moved() {
  return <MovedPage to="/accessbox/learn/password-strength/" />;
}
