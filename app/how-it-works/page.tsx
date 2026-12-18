import Link from "next/link";
import JsonLd, { breadcrumbs } from "../components/JsonLd";
import { pageMeta, SITE_URL } from "../lib/site";
import PhoneShot from "../components/PhoneShot";
import { ArrowRight, Check, Flag } from "../components/Icons";
import Tiers from "../components/Tiers";

export const metadata = pageMeta({
  path: "/how-it-works",
  title: "How it works: challenge, play, both confirm",
  description:
    "How CueUp works: challenge a friend to 15, 10 or 6 reds, play at your club, enter the score, and the other player confirms or disputes it. Then an Elo-style rating moves, with seven named tiers.",
});

const FORMATS = ["15 reds", "10 reds", "6 reds"];
const FRAMES = ["Best of 1", "Best of 3", "Best of 5"];

const QUESTIONS = [
  {
    q: "What if my friend never confirms?",
    a: "Then the result does not count and neither rating moves. A score only changes ratings once the other player confirms it.",
  },
  {
    q: "What if the score entered is wrong?",
    a: "The other player disputes it instead of confirming. A disputed result does not change anyone's rating.",
  },
  {
    q: "How do my friends join?",
    a: "Send them an invite on WhatsApp, or find them in your phone contacts. CueUp only matches phone numbers and shares nothing. Once they are in, you can challenge each other.",
  },
  {
    q: "Do I have to start at the bottom?",
    a: "No. After you fill in your profile, you pick the starting rating that fits your game: 200, 600, 900, 1200, 1600, 2000 or 2400. After that, only confirmed matches move it.",
  },
  {
    q: "Is there any money involved?",
    a: "No. There is no betting, no stakes and no money in CueUp. You play for bragging rights.",
  },
];

export default function HowItWorks() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "How it works", path: "/how-it-works" }], SITE_URL)} />
      <header className="page-head">
        <div className="wrap">
          <h1>A result counts when both players say so.</h1>
          <p className="lead">
            Three steps from &ldquo;want a game?&rdquo; to a rating you can trust. The whole thing
            is built for the table: one hand, low light, and a target of half a minute to log a
            result.
          </p>
        </div>
      </header>

      <section className="section feature" aria-labelledby="s1">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="s1">
              <span className="step-n">1.</span> Challenge a friend.
            </h2>
            <p>
              Pick who you are playing, the club and the format. Your friend sees the challenge
              on their Play screen.
            </p>
            <div className="formats" role="group" aria-label="Match formats">
              <div>
                <p className="formats-label">Reds</p>
                <ul>
                  {FORMATS.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="formats-label">Frames</p>
                <ul>
                  {FRAMES.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="feature-art">
            <PhoneShot
              src="/screens/play.webp"
              alt="Play screen of the CueUp app with challenges and upcoming matches, with sample data"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section feature feature-flip" aria-labelledby="s2">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="s2">
              <span className="step-n">2.</span> Play, then enter the score.
            </h2>
            <p>
              Play your match at the club. When you finish, one of you enters the frames won and
              the highest break.
            </p>
          </div>
          <div className="feature-art">
            <div className="entry" role="group" aria-label="Sample score entry">
              <p className="entry-title">Enter result</p>
              <p className="entry-sub">Highest break: 29</p>
              <dl className="entry-list">
                <div>
                  <dt>Format</dt>
                  <dd>15 reds, best of 3</dd>
                </div>
                <div>
                  <dt>Club</dt>
                  <dd>Margalla Cue Zone</dd>
                </div>
              </dl>
              <div className="entry-score">
                <div>
                  <span className="avatar avatar-blue" aria-hidden="true">BA</span>
                  <span>You</span>
                </div>
                <p aria-label="Score 2 to 1">
                  2<span aria-hidden="true">–</span>1
                </p>
                <div>
                  <span className="avatar avatar-green" aria-hidden="true">AK</span>
                  <span>Ahmed</span>
                </div>
              </div>
              <p className="entry-send">Send to Ahmed to confirm</p>
              <p className="sample-note">Sample entry on Bilal&rsquo;s phone. Names are invented.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section feature" aria-labelledby="s3">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="s3">
              <span className="step-n">3.</span> The other player confirms, or disputes.
            </h2>
            <ul className="outcomes">
              <li>
                <Check className="icon outcome-yes" />
                <div>
                  <strong>Confirm.</strong> The score is right, so it counts and both ratings move.
                </div>
              </li>
              <li>
                <Flag className="icon outcome-no" />
                <div>
                  <strong>Dispute.</strong> The score is wrong, so it does not count and nothing
                  moves.
                </div>
              </li>
            </ul>
            <p className="dispute-why">
              A dispute says what went wrong: wrong frame count, we didn&rsquo;t play, wrong
              opponent, or something else.
            </p>
          </div>
          <div className="feature-art">
            <PhoneShot
              src="/screens/confirm.webp"
              alt="Confirm result screen of the CueUp app with Dispute and Confirm buttons, with sample data"
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="rating-title">
        <div className="wrap rating-grid">
          <div className="section-head">
            <h2 id="rating-title">How the rating moves.</h2>
            <p>
              CueUp uses an Elo-style rating. When you join, you pick the starting rating that fits
              your game. Beat someone rated above you and you gain more; lose to someone rated below
              you and you drop more. At equal ratings a win is worth 12.
            </p>
          </div>
          <div className="rating-demo" role="group" aria-label="Sample rating change">
            <div className="rating-line">
              <span className="avatar avatar-green" aria-hidden="true">Y</span>
              <span className="rating-name">You win</span>
              <span className="rating-figs">
                1200 <ArrowRight className="icon icon-sm" /> <strong>1212</strong>
              </span>
              <span className="delta delta-up">+12</span>
            </div>
            <div className="rating-line">
              <span className="avatar avatar-amber" aria-hidden="true">F</span>
              <span className="rating-name">Your friend</span>
              <span className="rating-figs">
                1200 <ArrowRight className="icon icon-sm" /> <strong>1188</strong>
              </span>
              <span className="delta delta-down">−12</span>
            </div>
            <p className="sample-note">Two players at equal ratings. Beat someone rated 110 above you and the win is worth 16.</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="tiers-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="tiers-title">Seven tiers, from Beginner to Snooker Legend.</h2>
            <p>
              Your rating puts you in a named tier. Pick a starting rating when you sign up, then
              climb or drop one confirmed match at a time.
            </p>
          </div>
          <Tiers />
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap faq-wrap">
          <h2 id="faq-title">Questions</h2>
          <div className="faq">
            {QUESTIONS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section closing" aria-labelledby="next-title">
        <div className="wrap closing-in">
          <h2 id="next-title">Where will you play?</h2>
          <p>CueUp starts with clubs in Islamabad and Rawalpindi.</p>
          <Link className="btn btn-primary" href="/clubs">
            See clubs
            <ArrowRight className="icon icon-sm" />
          </Link>
        </div>
      </section>
    </>
  );
}
