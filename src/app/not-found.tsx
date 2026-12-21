import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell py-40 text-center">
      <p className="kicker">404</p>
      <h1 className="mt-3 text-5xl font-medium tracking-tight sm:text-7xl">This page doesn’t exist.</h1>
      <Link href="/" className="button primary mt-9">
        Back to home
      </Link>
    </div>
  );
}
