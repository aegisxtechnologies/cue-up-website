"use client";

import { useState } from "react";

const NUMBERS = [0, 1, 2, 3, 4, 5];

// Headline split into words so each one can rise out of its own mask.
function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="w">
            <span style={{ ["--i" as string]: start + i }}>{w}</span>
          </span>{" "}
        </span>
      ))}
    </>
  );
}

function Rail({ marker }: { marker: "a" | "b" }) {
  return (
    <div className="rail" aria-hidden="true">
      <div className="rail-nums">
        {NUMBERS.map((n) => (
          <span key={n} style={{ left: `${n * 20}%` }}>
            {n}
          </span>
        ))}
      </div>
      <div className="rail-bar" />
      <div className={`marker marker-${marker}`} />
    </div>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function Board() {
  const [run, setRun] = useState(0);

  return (
    <section className="board" aria-labelledby="hero-title">
      <div className="board-face">
        <div className="plate">
          <h1 id="hero-title" aria-label="Challenge a friend. Both confirm the score. Then the rating moves.">
            <span aria-hidden="true">
              <Words text="Challenge a friend. Both confirm the score. Then the rating moves." />
            </span>
          </h1>
          <div className="kiss" aria-hidden="true">
            <span className="ball ball-red">
              <i />
            </span>
            <span className="ball ball-cue">
              <i />
            </span>
          </div>
          <div className="plate-side">
            <p className="plate-sub">
              CueUp is the snooker app for club players in Pakistan.
            </p>
            <p className="status-chip"><span aria-hidden="true" className="dot" />In development. Android first, iPhone after.</p>
          </div>
        </div>

        <p className="sr-only">
          Sample match. Hamza A. enters a 3 to 1 win over Usman T. Usman confirms the score, and
          the ratings move from 1200 to 1211 and from 1200 to 1189.
        </p>

        <div className="play" key={run} aria-hidden="true">
          <div className="lane">
            <div className="who">
              <span className="avatar ring-a">HA</span>
              <span className="who-text">
                <strong>Hamza Ali</strong>
                <span>Lahore</span>
              </span>
            </div>
            <Rail marker="a" />
            <div className="rating">
              <span className="rating-label">Rating</span>
              <span className="rating-num rate-a" />
              <span className="delta delta-up">+11</span>
            </div>
          </div>

          <div className="lane">
            <div className="who">
              <span className="avatar ring-b">UT</span>
              <span className="who-text">
                <strong>Usman Tariq</strong>
                <span>Karachi</span>
              </span>
            </div>
            <Rail marker="b" />
            <div className="rating">
              <span className="rating-label">Rating</span>
              <span className="rating-num rate-b" />
              <span className="delta delta-down">−11</span>
            </div>
          </div>

          <div className="status">
            <div className="ticks">
              <div className="tick tick-a">
                <span className="tick-ring" />
                <span className="tick-check">
                  <Check />
                </span>
                <span className="tick-name">Hamza</span>
              </div>
              <div className="tick tick-b">
                <span className="tick-ring" />
                <span className="tick-pending" />
                <span className="tick-check">
                  <Check />
                </span>
                <span className="tick-name">Usman</span>
              </div>
            </div>
            <div className="status-text">
              <span className="s s-a">Hamza is entering the score…</span>
              <span className="s s-b">Hamza entered 3–1. Waiting for Usman to confirm.</span>
              <span className="s s-c">Confirmed by both. Ratings updated.</span>
            </div>
          </div>
        </div>

        <div className="board-foot">
          <span>Sample match with invented names and ratings.</span>
          <button type="button" className="replay" onClick={() => setRun((r) => r + 1)}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7" />
              <path d="M3 4v5h5" />
            </svg>
            Replay
          </button>
        </div>
      </div>
    </section>
  );
}
