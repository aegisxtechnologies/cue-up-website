"use client";

import { useState } from "react";
import { circle, initials, useCircle, type Player } from "./circle";

const Star = ({ filled }: { filled: boolean }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" />
  </svg>
);
const Bubble = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 5h16v11H9l-5 4V5z" />
  </svg>
);
const Flame = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.5 1.5 1.5 2.5 2.5 2.5C11 8 11.5 5.5 12 3z" />
  </svg>
);

function Avatar({ p, size = 40 }: { p?: Player; size?: number }) {
  return (
    <span
      className="fd-avatar"
      style={{ "--hue": p?.hue ?? "#a0a0a0", width: size, height: size } as React.CSSProperties}
      aria-hidden="true"
    >
      {initials(p?.name ?? "?")}
    </span>
  );
}

/** A small working feed: post, give Shabash, and see results land from the leaderboard. */
export default function FeedDemo() {
  const { players, posts } = useCircle();
  const [text, setText] = useState("");
  const [withBreak, setWithBreak] = useState(false);
  const [brk, setBrk] = useState("");
  const who = (id: string) => players.find((p) => p.id === id);
  const me = players.find((p) => p.me);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = Number(brk);
    circle.post(text, withBreak && n > 0 && n <= 147 ? Math.round(n) : undefined);
    setText("");
    setBrk("");
    setWithBreak(false);
  };

  return (
    <div className="fd">
      <div className="fd-head">
        <h3>Feed</h3>
        <p>Friends and clubs</p>
      </div>

      <form className="fd-compose" onSubmit={submit} aria-label="New post">
        <Avatar p={me} size={36} />
        <div className="fd-compose-main">
          <textarea
            value={text}
            maxLength={160}
            rows={2}
            placeholder="Share a result, a break or a challenge…"
            aria-label="What happened at the table?"
            onChange={(e) => setText(e.target.value)}
          />
          <div className="fd-compose-row">
            <button type="button" className={`fd-chip${withBreak ? " is-on" : ""}`} aria-pressed={withBreak} onClick={() => setWithBreak((v) => !v)}>
              Break
            </button>
            {withBreak && (
              <input
                className="fd-break-input"
                type="number"
                inputMode="numeric"
                min={1}
                max={147}
                placeholder="52"
                aria-label="Break, 1 to 147"
                value={brk}
                onChange={(e) => setBrk(e.target.value)}
              />
            )}
            <button type="submit" className="fd-post-btn" disabled={!text.trim()}>
              Post
            </button>
          </div>
        </div>
      </form>

      <ul className="fd-list">
        {posts.slice(0, 4).map((p) => {
          const author = who(p.by);
          return (
            <li className="fd-post" key={p.id}>
              <div className="fd-post-head">
                <Avatar p={author} />
                <div>
                  <strong>{author?.name || "A friend"}</strong>
                  <span>{p.where}</span>
                </div>
              </div>
              <p className="fd-text">{p.text}</p>
              {p.brk ? (
                <div className="fd-break">
                  <Flame />
                  <strong>{p.brk}</strong>
                  <span>
                    Break
                    {p.brk === 147 ? <small>A maximum</small> : p.brk >= 100 ? <small>A century</small> : null}
                  </span>
                </div>
              ) : null}
              {p.result ? (
                <div className="fd-result" aria-label={`${who(p.result.w)?.name ?? "A friend"} beat ${who(p.result.l)?.name ?? "a friend"} ${p.result.score}`}>
                  <span className="fd-side">
                    <Avatar p={who(p.result.w)} size={44} />
                    <span>{who(p.result.w)?.name.split(" ")[0] || "Friend"}</span>
                  </span>
                  <strong className="fd-score">
                    <span className="is-win">{p.result.score.split("–")[0]}</span>
                    <span aria-hidden="true">–</span>
                    <span>{p.result.score.split("–")[1]}</span>
                  </strong>
                  <span className="fd-side">
                    <Avatar p={who(p.result.l)} size={44} />
                    <span>{who(p.result.l)?.name.split(" ")[0] || "Friend"}</span>
                  </span>
                </div>
              ) : null}
              <div className="fd-actions">
                <button type="button" className={`fd-shabash${p.liked ? " is-on" : ""}`} aria-pressed={p.liked} onClick={() => circle.shabash(p.id)}>
                  <Star filled={p.liked} />
                  Shabash {p.shabash + (p.liked ? 1 : 0)}
                </button>
                <span className="fd-comments">
                  <Bubble />
                  {p.comments}
                  <span className="visually-hidden"> comments</span>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="lb-note">Sample feed. Posts stay in this browser only.</p>
    </div>
  );
}
