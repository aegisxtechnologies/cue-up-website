"use client";

import { useEffect, useRef, useState } from "react";
import PhoneShot from "./PhoneShot";

export type Shot = { src: string; cap: string; alt: string };

const Arrow = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
  </svg>
);
const Close = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const Zoom = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4 4M11 8.5v5M8.5 11h5" />
  </svg>
);

/**
 * A row of app screens. Tap one to see it large: previous and next, arrow keys, swipe on a
 * phone, Esc or the close button to leave. Uses the native modal dialog, so focus stays inside.
 */
export default function ShotGallery({ label, shots }: { label: string; shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const swipe = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const n = shots.length;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const open = (i: number, el: HTMLButtonElement) => {
    opener.current = el;
    setIndex(i);
  };
  const close = () => setIndex(null);
  const go = (step: number) => setIndex((i) => (i === null ? i : (i + step + n) % n));

  const shot = index === null ? null : shots[index];

  return (
    <>
      <ul className="fx-shots" aria-label={`${label} screens`} style={{ ["--n" as string]: n }}>
        {shots.map((s, i) => (
          <li key={s.src}>
            <figure>
              <button type="button" className="fx-zoom" aria-label={`Enlarge screen: ${s.cap}`} onClick={(e) => open(i, e.currentTarget)}>
                <PhoneShot src={`/screens/${s.src}.webp`} alt={`${s.alt}, with sample data`} lazy />
                <span className="fx-zoom-hint" aria-hidden="true">
                  <Zoom />
                </span>
              </button>
              <figcaption>{s.cap}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`${label} screens`}
        onClose={() => {
          setIndex(null);
          opener.current?.focus();
        }}
        onClick={(e) => {
          // A tap on the dark area around the screen closes it.
          const t = e.target as HTMLElement;
          if (t === dialog.current || t.classList.contains("lightbox-stage")) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          else if (e.key === "ArrowLeft") go(-1);
          else return;
          e.preventDefault();
        }}
      >
        {shot && index !== null && (
          <>
            <div
              className="lightbox-stage"
              onPointerDown={(e) => (swipe.current = e.clientX)}
              onPointerUp={(e) => {
                if (swipe.current === null) return;
                const dx = e.clientX - swipe.current;
                swipe.current = null;
                if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
              }}
            >
              <img
                key={shot.src}
                className="lightbox-img"
                src={`/screens/${shot.src}.webp`}
                alt={`${shot.alt}, with sample data`}
                width="560"
                height="1212"
                draggable={false}
              />
            </div>
            <div className="lightbox-bar">
              <button type="button" className="lightbox-btn" onClick={() => go(-1)} aria-label="Previous screen" disabled={n < 2}>
                <Arrow back />
              </button>
              <p className="lightbox-cap" aria-live="polite">
                <strong>{shot.cap}</strong>
                <span>
                  {index + 1} of {n}
                </span>
              </p>
              <button type="button" className="lightbox-btn" onClick={() => go(1)} aria-label="Next screen" disabled={n < 2}>
                <Arrow />
              </button>
            </div>
            <button type="button" className="lightbox-btn lightbox-close" onClick={close} aria-label="Close" autoFocus>
              <Close />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
