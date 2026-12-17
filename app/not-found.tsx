import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "./components/Icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section closing" aria-labelledby="nf-title">
      <div className="wrap closing-in">
        <h1 id="nf-title">That shot missed.</h1>
        <p>This page does not exist. The table is still set up on the home page.</p>
        <Link className="btn btn-primary" href="/">
          Back to CueUp
          <ArrowRight className="icon icon-sm" />
        </Link>
      </div>
    </section>
  );
}
