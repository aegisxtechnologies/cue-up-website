"use client";

import { useEffect, useState } from "react";
import { INDEXABLE, SITE_URL } from "../lib/site";

const MESSAGE =
  "CueUp: snooker with your friends, scored fairly. Challenge a friend, both confirm the score, then the rating moves.";

/** A chat bubble, drawn in the same stroke as the site's other icons. */
function Bubble() {
  return (
    <svg className="icon icon-sm" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z" />
      <path d="M9 10h6M9 13.5h4" />
    </svg>
  );
}

/**
 * Opens WhatsApp (app on phones, WhatsApp Web on computers) with a short message and the
 * site address. Friends join CueUp through WhatsApp, so this is the one share that matters.
 */
export default function ShareWhatsApp({
  className = "btn btn-primary",
  label = "Share on WhatsApp",
}: {
  className?: string;
  label?: string;
}) {
  const [url, setUrl] = useState(`${SITE_URL}/`);
  useEffect(() => {
    // Preview builds have no fixed domain: share the address this page is served from.
    if (!INDEXABLE) setUrl(`${window.location.origin}/`);
  }, []);

  return (
    <a
      className={className}
      href={`https://wa.me/?text=${encodeURIComponent(`${MESSAGE} ${url}`)}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Bubble />
      {label}
      <span className="visually-hidden"> (opens WhatsApp)</span>
    </a>
  );
}
