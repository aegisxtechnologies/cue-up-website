"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { circle, initials, useCircle, type LastResult } from "./circle";
import { eloGain, tierOf } from "../lib/rating";

const NUMBERS = [0, 1, 2, 3, 4, 5];

type Phase = "entering" | "waiting" | "confirmed" | "disputed";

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

/** Counts smoothly to the target number, or jumps straight there when `instant`. */
function useAnimatedNumber(target: number, instant: boolean) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (instant) {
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
  }, [target, instant]);
  return value;
}

/** The frames of a result from your side: [yours, theirs]. */
function framesFor(last: LastResult): [number, number] {
  const [a, b] = last.score.split("–").map(Number);
  return last.w === "me" ? [a, b] : [b, a];
}
const isMine = (last: LastResult | null) => !!last && (last.w === "me" || last.l === "me");
const first = (name: string) => name.trim().split(/\s+/)[0] || "Your friend";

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
  hue,
  locked,
  onSet,
}: {
  name: string;
  frames: number;
  hue: string;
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
          className="sb-marker"
          style={{ left: `calc(26px + (100% - 52px) * ${frames / 5})`, ["--f" as string]: frames, ["--c" as string]: hue }}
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

function Chevron() {
  return (
    <svg className="sb-pick-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

const HEADLINE = "Put a score on the board.";

/**
 * The club scoreboard: you against a friend from the sample circle. Set the frames, send
 * the score, then confirm or dispute it as your friend. Confirming records the result in
 * the shared circle, so the leaderboard and feed further down the page move with it.
 * The first time the board is seen it replays the hero match (already recorded), without
 * changing anything.
 */
export default function Scoreboard() {
  const reduced = usePrefersReducedMotion();
  const { players, last } = useCircle();
  const ref = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const touched = useRef(false);

  const [live, setLive] = useState(false);
  const [oppId, setOppId] = useState("hamza");
  const [fa, setFa] = useState(3);
  const [fb, setFb] = useState(1);
  const [phase, setPhase] = useState<Phase>("confirmed");
  const [replay, setReplay] = useState(false);

  const me = players.find((p) => p.me)!;
  const others = players.filter((p) => !p.me);
  const opp = others.find((p) => p.id === oppId) ?? others[0];

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  // Keep the latest values for the timers and effects below.
  const now = useRef({ phase, last, reduced });
  useLayoutEffect(() => {
    now.current = { phase, last, reduced };
  });

  // A result of yours recorded anywhere (here, on the leaderboard, or loaded from an
  // earlier visit) shows here as the confirmed match. A newer result between two friends
  // clears the board for a fresh match.
  useEffect(() => {
    clearTimers();
    setReplay(false);
    if (isMine(last)) {
      const [a, b] = framesFor(last!);
      setOppId(last!.w === "me" ? last!.l : last!.w);
      setFa(a);
      setFb(b);
      setPhase("confirmed");
    } else if (now.current.phase === "confirmed") {
      setFa(0);
      setFb(0);
      setPhase("entering");
    }
  }, [last]);

  // The chosen friend was removed from the circle: start fresh with someone else.
  const oppGone = !others.some((p) => p.id === oppId);
  useEffect(() => {
    if (!oppGone) return;
    setOppId(others[0]?.id ?? "");
    if (now.current.phase !== "confirmed" || !isMine(now.current.last)) {
      setFa(0);
      setFb(0);
      setPhase("entering");
    }
  }, [oppGone]); // eslint-disable-line react-hooks/exhaustive-deps

  const mineLast = last && ((last.w === "me" && last.l === opp.id) || (last.l === "me" && last.w === opp.id)) ? last : null;
  const myChange = mineLast ? (mineLast.w === "me" ? mineLast.gain : -mineLast.gain) : 0;
  // While the opening replay runs, show the ratings from before that match.
  const pre = replay && phase !== "confirmed" ? myChange : 0;
  const ra = me.rating - pre;
  const rb = opp.rating + pre;
  const settle = reduced || phase !== "confirmed";
  const shownA = useAnimatedNumber(ra, settle);
  const shownB = useAnimatedNumber(rb, settle);
  const showChange = phase === "confirmed" && !!mineLast;

  // First time the board is in view: replay your last match (the hero match on a first
  // visit). It only animates what is already recorded and never changes the circle.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const play = () => {
      setLive(true);
      const { reduced: r, last: l, phase: p } = now.current;
      if (r || touched.current || p !== "confirmed" || !isMine(l)) return;
      const [a, b] = framesFor(l!);
      setReplay(true);
      setPhase("entering");
      setFa(0);
      setFb(0);
      const at = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, ms));
      at(500, () => { setFa(a); setFb(b); });
      at(2200, () => setPhase("waiting"));
      at(3800, () => { setPhase("confirmed"); setReplay(false); });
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
  }, []);

  const busy = replay;
  const act = () => {
    touched.current = true;
  };

  const setFrames = (who: "a" | "b", n: number) => {
    act();
    if (phase === "confirmed" || busy) return;
    (who === "a" ? setFa : setFb)(Math.max(0, Math.min(5, n)));
    setPhase("entering");
  };

  const pick = (id: string) => {
    act();
    setOppId(id);
    setFa(0);
    setFb(0);
    setPhase("entering");
  };

  const send = () => { act(); setPhase("waiting"); };
  const dispute = () => { act(); setPhase("disputed"); };
  const fix = () => { act(); setPhase("entering"); };
  const newMatch = () => { act(); setFa(0); setFb(0); setPhase("entering"); };
  const confirm = () => {
    act();
    if (fa === fb) return;
    const result = fa > fb
      ? circle.record(me.id, opp.id, `${fa}–${fb}`)
      : circle.record(opp.id, me.id, `${fb}–${fa}`);
    if (result) setPhase("confirmed");
  };

  const locked = phase === "confirmed" || busy;
  const level = fa === fb;
  const score = `${fa}–${fb}`;
  const oName = first(opp.name);
  const meName = me.name.trim() || "You";
  const gainIf = level ? 0 : fa > fb ? eloGain(ra, rb) : eloGain(rb, ra);
  const sign = (n: number) => (n >= 0 ? `+${n}` : `−${-n}`);

  let status: React.ReactNode;
  let tone = "info";
  if (phase === "entering") {
    status = level
      ? fa === 0
        ? "Set the frames each of you won: tap a number or drag a ball."
        : "A match needs a winner. Give one player more frames."
      : `You are entering ${score}. If ${oName} confirms: you ${sign(fa > fb ? gainIf : -gainIf)}, ${oName} ${sign(fa > fb ? -gainIf : gainIf)}.`;
  } else if (phase === "waiting") {
    status = `You entered ${score}. Waiting for ${oName} to confirm.`;
    tone = "wait";
  } else if (phase === "confirmed") {
    status = mineLast
      ? `Confirmed by both. You ${sign(myChange)}, ${oName} ${sign(-myChange)}. The leaderboard and feed below have it too.`
      : "Confirmed by both. Ratings updated.";
    tone = "done";
  } else {
    status = `${oName} disputed the score. No rating moves until it is fixed.`;
    tone = "bad";
  }

  const ratingBox = (shown: number, change: number) => (
    <div className="sb-rating">
      <span className="sb-rating-label">Rating</span>
      <span className="sb-num">{shown}</span>
      {showChange && change !== 0 && (
        <span className={`sb-delta ${change > 0 ? "sb-delta-up" : "sb-delta-down"}`}>{sign(change)}</span>
      )}
    </div>
  );

  return (
    <section ref={ref} className={`sb${live ? " sb-live" : ""}`} aria-labelledby="sb-title">
      <div className="sb-face">
        <div className="sb-plate">
          <h2 id="sb-title" aria-label={HEADLINE}>
            <span aria-hidden="true">
              <Words text={HEADLINE} />
            </span>
          </h2>
          <div className="sb-kiss" aria-hidden="true">
            <span className="sb-ball sb-ball-red"><i /></span>
            <span className="sb-ball sb-ball-cue"><i /></span>
          </div>
          <p className="sb-sub">
            Send your friend a score, then confirm or dispute it as them. Ratings move here and
            on the leaderboard below.
          </p>
        </div>

        <div className="sb-play">
          <div className="sb-lane">
            <div className="sb-who">
              <span className="sb-avatar" style={{ ["--hue" as string]: me.hue }} aria-hidden="true">{initials(meName)}</span>
              <span className="sb-who-text">
                <strong>{meName}</strong>
                <span>{tierOf(shownA).name}</span>
              </span>
            </div>
            <Rail name={meName} frames={fa} hue={me.hue} locked={locked} onSet={(n) => setFrames("a", n)} />
            <div className="sb-side">
              <Stepper label={meName} value={fa} locked={locked} onChange={(n) => setFrames("a", n)} />
              {ratingBox(shownA, myChange)}
            </div>
          </div>

          <div className="sb-lane">
            <div className="sb-who">
              <span className="sb-avatar" style={{ ["--hue" as string]: opp.hue }} aria-hidden="true">{initials(opp.name)}</span>
              <span className="sb-who-text">
                <label className="sb-pick">
                  <span className="visually-hidden">Your opponent</span>
                  <select
                    value={opp.id}
                    disabled={busy || phase === "waiting" || phase === "disputed"}
                    onChange={(e) => pick(e.target.value)}
                  >
                    {others.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name || "Unnamed"}
                      </option>
                    ))}
                  </select>
                  <Chevron />
                </label>
                <span>{tierOf(shownB).name}</span>
              </span>
            </div>
            <Rail name={opp.name} frames={fb} hue={opp.hue} locked={locked} onSet={(n) => setFrames("b", n)} />
            <div className="sb-side">
              <Stepper label={opp.name} value={fb} locked={locked} onChange={(n) => setFrames("b", n)} />
              {ratingBox(shownB, -myChange)}
            </div>
          </div>

          <div className="sb-status">
            <div className="sb-ticks" aria-hidden="true">
              <div className={`sb-tick${phase === "waiting" || phase === "confirmed" || phase === "disputed" ? " is-on" : ""}`}>
                <span className="sb-tick-mark"><Tick /></span>
                <span className="sb-tick-name">You</span>
              </div>
              <div className={`sb-tick${phase === "confirmed" ? " is-on" : ""}${phase === "waiting" ? " is-wait" : ""}${phase === "disputed" ? " is-bad" : ""}`}>
                <span className="sb-tick-mark">{phase === "disputed" ? <Cross /> : <Tick />}</span>
                <span className="sb-tick-name">{oName}</span>
              </div>
            </div>
            <p className={`sb-status-text sb-tone-${tone}`} aria-live="polite">{status}</p>
            <div className="sb-actions">
              {phase === "entering" && (
                <button key="send" type="button" className="sb-btn sb-btn-main" disabled={level || busy} onClick={send}>
                  Send to {oName}
                </button>
              )}
              {phase === "waiting" && (
                <>
                  <button key="confirm" type="button" className="sb-btn sb-btn-go" disabled={busy} onClick={confirm}>
                    <Tick /> Confirm as {oName}
                  </button>
                  <button key="dispute" type="button" className="sb-btn" disabled={busy} onClick={dispute}>
                    Dispute
                  </button>
                </>
              )}
              {phase === "disputed" && (
                <button key="fix" type="button" className="sb-btn sb-btn-main" onClick={fix}>
                  Fix the score
                </button>
              )}
              {phase === "confirmed" && (
                <button key="again" type="button" className="sb-btn sb-btn-main" disabled={busy} onClick={newMatch}>
                  Play another match
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="sb-foot">
          <span>Sample friends, kept in this browser. Same rating maths as the app.</span>
          <Link className="sb-link" href="/how-it-works#rating-title">
            How ratings and disputes work
          </Link>
        </div>
      </div>
    </section>
  );
}
