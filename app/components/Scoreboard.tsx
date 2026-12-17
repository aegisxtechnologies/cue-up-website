"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { K } from "../lib/rating";

const NUMBERS = [0, 1, 2, 3, 4, 5];
const START = 1200;

type Phase = "entering" | "waiting" | "confirmed" | "disputed";

/** Elo-style change for player A: positive if A gains. */
function eloDelta(ra: number, rb: number, fa: number, fb: number) {
  if (fa === fb) return 0;
  const expectedA = 1 / (1 + Math.pow(10, (rb - ra) / 400));
  const scoreA = fa > fb ? 1 : 0;
  return Math.round(K * (scoreA - expectedA));
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Counts smoothly to the target number. */
function useAnimatedNumber(target: number, reduced: boolean) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (reduced) {
      setValue(target);
      from.current = target;
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      const eased = 1 - Math.pow(1 - t, 4);
      const v = Math.round(a + (target - a) * eased);
      setValue(v);
      from.current = v;
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);
  return value;
}

// Headline split into words so each one can rise out of its own mask.
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="sb-w">
            <span style={{ ["--i" as string]: i }}>{w}</span>
          </span>{" "}
        </span>
      ))}
    </>
  );
}

function Rail({
  name,
  frames,
  tone,
  locked,
  onSet,
}: {
  name: string;
  frames: number;
  tone: "a" | "b";
  locked: boolean;
  onSet: (n: number) => void;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromPointer = (clientX: number) => {
    const el = bar.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - r.left - 26) / (r.width - 52)));
    onSet(Math.round(ratio * 5));
  };

  return (
    <div className={`sb-rail${locked ? " is-locked" : ""}`}>
      <div className="sb-rail-nums" role="radiogroup" aria-label={`Frames won by ${name}`}>
        {NUMBERS.map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={frames === n}
            aria-label={`${n} frames`}
            disabled={locked}
            className={frames === n ? "is-on" : undefined}
            style={{ left: `${n * 20}%` }}
            onClick={() => onSet(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <div
        ref={bar}
        className="sb-rail-track"
        aria-hidden="true"
        onPointerDown={(e) => {
          if (locked) return;
          dragging.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <div className="sb-rail-bar" />
        <div
          className={`sb-marker sb-marker-${tone}`}
          style={{ left: `calc(26px + (100% - 52px) * ${frames / 5})`, ["--f" as string]: frames }}
        />
      </div>
    </div>
  );
}

function Stepper({
  label,
  value,
  locked,
  onChange,
}: {
  label: string;
  value: number;
  locked: boolean;
  onChange: (n: number) => void;
}) {
  return (
    <div className="sb-stepper" role="group" aria-label={`Frames won by ${label}`}>
      <button type="button" aria-label={`One frame fewer for ${label}`} disabled={locked || value <= 0} onClick={() => onChange(value - 1)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M6 12h12" /></svg>
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`One frame more for ${label}`} disabled={locked || value >= 5} onClick={() => onChange(value + 1)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12" /></svg>
      </button>
    </div>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Cross() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M7 7l10 10M17 7L7 17" />
    </svg>
  );
}

/**
 * The club scoreboard, now playable. Set the frames each friend won, send the score,
 * then confirm or dispute it as the other player. Ratings only move after confirmation,
 * using an Elo-style illustration. A short demo plays the first time the board is seen.
 */
export default function Scoreboard() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const touched = useRef(false);

  const [live, setLive] = useState(false);
  const [fa, setFa] = useState(3);
  const [fb, setFb] = useState(1);
  const [ra, setRa] = useState(START); // ratings before this match
  const [rb, setRb] = useState(START);
  const [phase, setPhase] = useState<Phase>("confirmed");

  const delta = eloDelta(ra, rb, fa, fb);
  const applied = phase === "confirmed";
  const shownA = useAnimatedNumber(applied ? ra + delta : ra, reduced);
  const shownB = useAnimatedNumber(applied ? rb - delta : rb, reduced);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  // First time the board is in view: play the demo match, unless the visitor already touched it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const play = () => {
      setLive(true);
      if (reduced || touched.current) return;
      setPhase("entering");
      setFa(0);
      setFb(0);
      timers.current.push(window.setTimeout(() => { setFa(3); setFb(1); }, 500));
      timers.current.push(window.setTimeout(() => setPhase("waiting"), 2200));
      timers.current.push(window.setTimeout(() => setPhase("confirmed"), 3800));
    };
    if (typeof IntersectionObserver === "undefined") return play();
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimers();
    };
  }, [reduced]);

  const interact = useCallback(() => {
    touched.current = true;
    clearTimers();
  }, []);

  const setFrames = (who: "a" | "b", n: number) => {
    interact();
    if (phase === "confirmed") return;
    (who === "a" ? setFa : setFb)(Math.max(0, Math.min(5, n)));
    setPhase("entering");
  };

  const send = () => { interact(); setPhase("waiting"); };
  const confirm = () => { interact(); setPhase("confirmed"); };
  const dispute = () => { interact(); setPhase("disputed"); };
  const fix = () => { interact(); setPhase("entering"); };
  const newMatch = () => {
    interact();
    setRa(ra + delta);
    setRb(rb - delta);
    setFa(0);
    setFb(0);
    setPhase("entering");
  };
  const reset = () => {
    interact();
    setRa(START);
    setRb(START);
    setFa(0);
    setFb(0);
    setPhase("entering");
  };

  const locked = phase === "confirmed";
  const level = fa === fb;
  const score = `${fa}–${fb}`;
  const preview = level
    ? null
    : `If Usman confirms: Hamza ${delta >= 0 ? "+" : "−"}${Math.abs(delta)}, Usman ${delta <= 0 ? "+" : "−"}${Math.abs(delta)}`;

  let status: React.ReactNode;
  let tone = "info";
  if (phase === "entering") {
    status = level
      ? fa === 0
        ? "Set the frames each friend won: tap a number or drag a ball."
        : "A match needs a winner. Give one player more frames."
      : `Hamza is entering ${score}. ${preview}.`;
  } else if (phase === "waiting") {
    status = `Hamza entered ${score}. Waiting for Usman to confirm.`;
    tone = "wait";
  } else if (phase === "confirmed") {
    status = "Confirmed by both. Ratings updated.";
    tone = "done";
  } else {
    status = "Usman disputed the score. No rating moves until it is fixed.";
    tone = "bad";
  }

  const lane = (
    who: "a" | "b",
    p: { initials: string; name: string; city: string; frames: number; shown: number; change: number }
  ) => (
    <div className="sb-lane">
      <div className="sb-who">
        <span className={`sb-avatar sb-ring-${who}`} aria-hidden="true">{p.initials}</span>
        <span className="sb-who-text">
          <strong>{p.name}</strong>
          <span>{p.city}</span>
        </span>
      </div>
      <Rail name={p.name} frames={p.frames} tone={who} locked={locked} onSet={(n) => setFrames(who, n)} />
      <div className="sb-side">
        <Stepper label={p.name} value={p.frames} locked={locked} onChange={(n) => setFrames(who, n)} />
        <div className="sb-rating">
          <span className="sb-rating-label">Rating</span>
          <span className="sb-num">{p.shown}</span>
          {applied && p.change !== 0 && (
            <span className={`sb-delta ${p.change > 0 ? "sb-delta-up" : "sb-delta-down"}`}>
              {p.change > 0 ? "+" : "−"}
              {Math.abs(p.change)}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section
      ref={ref}
      className={`sb${live ? " sb-live" : ""}`}
      aria-labelledby="sb-title"
      onPointerDownCapture={interact}
      onKeyDownCapture={interact}
    >
      <div className="sb-face">
        <div className="sb-plate">
          <h2 id="sb-title" aria-label="Challenge a friend. Both confirm the score. Then the rating moves.">
            <span aria-hidden="true">
              <Words text="Challenge a friend. Both confirm the score. Then the rating moves." />
            </span>
          </h2>
          <div className="sb-kiss" aria-hidden="true">
            <span className="sb-ball sb-ball-red"><i /></span>
            <span className="sb-ball sb-ball-cue"><i /></span>
          </div>
          <p className="sb-sub">
            Try it. Set the frames, send the score, then confirm or dispute it as Usman. Ratings only
            move once both agree.
          </p>
        </div>

        <div className="sb-play">
          {lane("a", { initials: "HA", name: "Hamza Ali", city: "Lahore", frames: fa, shown: shownA, change: delta })}
          {lane("b", { initials: "UT", name: "Usman Tariq", city: "Karachi", frames: fb, shown: shownB, change: -delta })}

          <div className="sb-status">
            <div className="sb-ticks" aria-hidden="true">
              <div className={`sb-tick${phase === "waiting" || phase === "confirmed" || phase === "disputed" ? " is-on" : ""}`}>
                <span className="sb-tick-mark"><Tick /></span>
                <span className="sb-tick-name">Hamza</span>
              </div>
              <div className={`sb-tick${phase === "confirmed" ? " is-on" : ""}${phase === "waiting" ? " is-wait" : ""}${phase === "disputed" ? " is-bad" : ""}`}>
                <span className="sb-tick-mark">{phase === "disputed" ? <Cross /> : <Tick />}</span>
                <span className="sb-tick-name">Usman</span>
              </div>
            </div>
            <p className={`sb-status-text sb-tone-${tone}`} aria-live="polite">{status}</p>
            <div className="sb-actions">
              {phase === "entering" && (
                <button type="button" className="sb-btn sb-btn-main" disabled={level} onClick={send}>
                  Send to Usman
                </button>
              )}
              {phase === "waiting" && (
                <>
                  <button type="button" className="sb-btn sb-btn-go" onClick={confirm}>
                    <Tick /> Confirm as Usman
                  </button>
                  <button type="button" className="sb-btn" onClick={dispute}>
                    Dispute
                  </button>
                </>
              )}
              {phase === "disputed" && (
                <button type="button" className="sb-btn sb-btn-main" onClick={fix}>
                  Fix the score
                </button>
              )}
              {phase === "confirmed" && (
                <button type="button" className="sb-btn sb-btn-main" onClick={newMatch}>
                  Play another match
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="sb-foot">
          <span>Sample friends and ratings. The app&rsquo;s exact rating formula may differ.</span>
          <button type="button" className="sb-replay" onClick={reset}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7" />
              <path d="M3 4v5h5" />
            </svg>
            Reset ratings
          </button>
        </div>
      </div>
    </section>
  );
}
