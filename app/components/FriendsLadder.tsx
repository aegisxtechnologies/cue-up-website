"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { circle, initials, MAX_PLAYERS, useCircle, type Circle } from "./circle";
import { STARTING_RATINGS, tierOf } from "../lib/rating";

const SCORES = ["1–0", "2–0", "2–1", "3–0", "3–1", "3–2"];

function Chevron() {
  return (
    <svg className="lb-tool-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/** A playable friends leaderboard: rename anyone, add friends, record results. */
export default function FriendsLadder() {
  const data = useCircle();
  const { players, last } = data;
  const ranked = [...players].sort((a, b) => b.rating - a.rating);
  const me = players.find((p) => p.me)!;

  const [winner, setWinner] = useState("me");
  const [loser, setLoser] = useState("");
  const [score, setScore] = useState("2–1");
  const [newName, setNewName] = useState("");
  const [newRating, setNewRating] = useState(1200);
  const [msg, setMsg] = useState("Tap any name to rename it. The list re-sorts by rating.");
  // Undo for the last removal: offered only while nothing else has changed since.
  const [undo, setUndo] = useState<{ before: Circle; after: Circle; name: string } | null>(null);
  const canUndo = !!undo && undo.after === data;

  const w = players.some((p) => p.id === winner) ? winner : me.id;
  const lCandidates = players.filter((p) => p.id !== w);
  const l = lCandidates.some((p) => p.id === loser) ? loser : lCandidates[0]?.id ?? "";
  const nameOf = (id: string) => players.find((p) => p.id === id)?.name ?? "A friend";

  // Slide rows to their new place when the order changes.
  const rows = useRef(new Map<string, HTMLLIElement>());
  const prev = useRef(new Map<string, number>());
  const order = ranked.map((p) => p.id).join(",");
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = new Map<string, number>();
    rows.current.forEach((el, id) => {
      const top = el.offsetTop;
      next.set(id, top);
      const before = prev.current.get(id);
      if (!reduce && before !== undefined && before !== top) {
        el.style.transition = "none";
        el.style.transform = `translateY(${before - top}px)`;
        void el.offsetHeight;
        el.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
        el.style.transform = "";
      }
    });
    prev.current = next;
  }, [order]);

  const record = (e: React.FormEvent) => {
    e.preventDefault();
    const r = circle.record(w, l, score);
    if (!r) return;
    const first = (id: string) => nameOf(id).split(" ")[0];
    let text = `Confirmed by both. ${first(r.w)} +${r.gain}, ${first(r.l)} −${r.gain}.`;
    if (r.up) text += ` ${first(r.w)} moves up to ${r.up}.`;
    if (r.down) text += ` ${first(r.l)} drops to ${r.down}.`;
    setMsg(text + " It is on the feed too.");
  };

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (players.length >= MAX_PLAYERS) return;
    circle.add(newName, newRating);
    setMsg(`${newName.trim() || "New friend"} joins at ${newRating}, as ${tierOf(newRating).name}.`);
    setNewName("");
  };

  const remove = (id: string) => {
    const name = nameOf(id).trim() || "That friend";
    const before = data;
    const after = circle.remove(id);
    setUndo({ before, after, name });
    setMsg(`${name} is off the list, with their posts.`);
  };

  const restore = () => {
    if (!undo) return;
    circle.restore(undo.before);
    setMsg(`${undo.name} is back.`);
    setUndo(null);
  };

  return (
    <div className="lb">
      <div className="lb-head">
        <div>
          <h3>Friends leaderboard</h3>
          <p>A sample circle. Make it yours.</p>
        </div>
        <button
          type="button"
          className="lb-link"
          onClick={() => {
            circle.reset();
            setMsg("Back to the sample circle.");
          }}
        >
          Reset
        </button>
      </div>

      <ol className="lb-list">
        {ranked.map((p, i) => {
          const delta = last && (last.w === p.id ? last.gain : last.l === p.id ? -last.gain : 0);
          return (
            <li
              key={p.id}
              ref={(el) => {
                if (el) rows.current.set(p.id, el);
                else rows.current.delete(p.id);
              }}
              className={`lb-row${p.me ? " is-me" : ""}`}
            >
              <span className={`lb-rank${i < 3 ? " is-top" : ""}`}>{i + 1}</span>
              <span className="lb-avatar" style={{ "--hue": p.hue } as React.CSSProperties} aria-hidden="true">
                {initials(p.name)}
              </span>
              <span className="lb-who">
                <input
                  className="lb-name"
                  value={p.name}
                  maxLength={18}
                  aria-label={`Name of the player in place ${i + 1}`}
                  onChange={(e) => circle.rename(p.id, e.target.value)}
                />
                <span className="lb-tier">{tierOf(p.rating).name}</span>
              </span>
              <span className="lb-score">
                <strong className="lb-rating">{p.rating}</strong>
                {delta ? (
                  <span key={`${p.rating}`} className={`lb-delta ${delta > 0 ? "is-up" : "is-down"}`}>
                    {delta > 0 ? `+${delta}` : `−${-delta}`}
                  </span>
                ) : null}
              </span>
              {!p.me && players.length > 3 ? (
                <button type="button" className="lb-x" aria-label={`Remove ${p.name || "this friend"}`} onClick={() => remove(p.id)}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              ) : (
                <span className="lb-x-space" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>

      <p className="lb-msg" aria-live="polite">
        {msg}
        {canUndo && (
          <button type="button" className="lb-undo" onClick={restore}>
            Undo
          </button>
        )}
      </p>

      <details className="lb-tool" name="lb-tools">
        <summary>
          Record a result between friends
          <Chevron />
        </summary>
        <form className="lb-tool-body lb-record" onSubmit={record} aria-label="Record a result">
          <div className="lb-fields">
            <label>
              <span>Winner</span>
              <select value={w} onChange={(e) => setWinner(e.target.value)}>
                {players.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name || "Unnamed"}
                  </option>
                ))}
              </select>
            </label>
            <label className="lb-score-field">
              <span>Score</span>
              <select value={score} onChange={(e) => setScore(e.target.value)}>
                {SCORES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Loser</span>
              <select value={l} onChange={(e) => setLoser(e.target.value)}>
                {lCandidates.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name || "Unnamed"}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button type="submit" className="lb-go">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12l5 5L20 7" />
            </svg>
            Both confirm
          </button>
        </form>
      </details>

      {players.length < MAX_PLAYERS && (
        <details className="lb-tool" name="lb-tools">
          <summary>
            Add a friend
            <Chevron />
          </summary>
          <form className="lb-tool-body lb-add" onSubmit={add} aria-label="Add a friend">
            <label className="lb-add-name">
              <span>Name</span>
              <input value={newName} maxLength={18} placeholder="Friend's name" onChange={(e) => setNewName(e.target.value)} />
            </label>
            <label>
              <span>Starts at</span>
              <select value={newRating} onChange={(e) => setNewRating(Number(e.target.value))}>
                {STARTING_RATINGS.map((r) => (
                  <option key={r} value={r}>
                    {r}, {tierOf(r).name}
                  </option>
                ))}
              </select>
            </label>
            <button type="submit" className="lb-add-btn">
              Add
            </button>
          </form>
        </details>
      )}
      <p className="lb-note">Sample data. Your names stay in this browser only.</p>
    </div>
  );
}
