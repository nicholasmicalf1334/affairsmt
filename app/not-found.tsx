import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | AFFAIRS" };

export default function NotFound() {
  return (
    <main className="nf">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/logo-white.png" alt="AFFAIRS" width={871} height={311} className="nf-logo" />
      <p className="nf-code">404</p>
      <p className="label">Wrong room, darling.</p>
      <Link href="/" className="btn">Back to the party</Link>
    </main>
  );
}
