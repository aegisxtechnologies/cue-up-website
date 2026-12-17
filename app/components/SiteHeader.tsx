"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PAGES } from "./pages";


export default function SiteHeader() {
  const path = usePathname()?.replace(/\/$/, "") || "/";

  return (
    <header className="site-head">
      <div className="wrap head-in">
        <Link className="brand" href="/" aria-current={path === "/" ? "page" : undefined}>
          <img src="/logo-mark.svg" alt="" width="34" height="34" />
          <span>CueUp</span>
        </Link>
        <nav className="site-nav" aria-label="Pages">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} aria-current={path === p.href ? "page" : undefined}>
              {p.label}
            </Link>
          ))}
        </nav>
        <p className="head-status">
          <span className="dot" aria-hidden="true" />
          Android first
        </p>
      </div>
    </header>
  );
}
