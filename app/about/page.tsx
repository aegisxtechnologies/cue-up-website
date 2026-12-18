import Link from "next/link";
import JsonLd, { breadcrumbs } from "../components/JsonLd";
import { pageMeta, SITE_URL } from "../lib/site";
import { ArrowRight, Ban, Check, Flag, Info, Phone, ShieldCheck } from "../components/Icons";

export const metadata = pageMeta({
  path: "/about",
  title: "About CueUp and fair play",
  description:
    "CueUp is a snooker app for friends in Pakistan. Both players confirm every result, a wrong score can be disputed, and there is no betting, no stakes and no money.",
});

const RULES = [
  {
    icon: Check,
    title: "Both players confirm every result.",
    text: "A score counts only when the other player confirms it. That is how CueUp keeps fake results off the leaderboard.",
  },
  {
    icon: Flag,
    title: "A wrong score can be disputed.",
    text: "If the score entered is wrong, the other player disputes it instead of confirming, and no rating moves.",
  },
  {
    icon: Ban,
    title: "No betting, no stakes, no money.",
    text: "CueUp is for bragging rights. There is no money anywhere in the app, and if someone posts about betting you can report it.",
  },
  {
    icon: ShieldCheck,
    title: "Report, block and hide.",
    text: "Report a post or a player for spam, abuse, fake scores or betting. Block anyone so they can't see or challenge you, and choose whether only friends can challenge you.",
  },
  {
    icon: Info,
    title: "Honest about what is official.",
    text: "The Pakistan pros come from news reports. CueUp is not affiliated with the PBSA and does not publish an official ranking.",
  },
];

export default function About() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Fair play", path: "/about" }], SITE_URL)} />
      <header className="page-head">
        <div className="wrap">
          <h1>About CueUp.</h1>
          <p className="lead">
            CueUp is a snooker app for friends who play at clubs in Pakistan. You challenge each
            other, play, both confirm the score, and a rating moves. There is a small feed, a list
            of clubs and Pakistan&rsquo;s top players too.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="who-title">
        <div className="wrap about-grid">
          <h2 id="who-title">Who it is for.</h2>
          <div className="prose-col">
            <p>
              Friend groups who play a few times a week with the same people and want to settle who
              is ahead. Later, players who want to chase a rating against more of the club.
            </p>
            <p>
              It is built for the table: one hand, low light, and a target of thirty seconds from
              &ldquo;we finished&rdquo; to &ldquo;result entered&rdquo;.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="fair-title">
        <div className="wrap about-grid">
          <div className="about-side">
            <h2 id="fair-title">Fair play.</h2>
            <p>Five rules that never change.</p>
          </div>
          <ul className="rules">
            {RULES.map((r) => (
              <li className="rule" key={r.title}>
                <r.icon className="icon rule-icon" />
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="status-title">
        <div className="wrap about-grid">
          <h2 id="status-title">Where it stands.</h2>
          <div className="prose-col">
            <ul className="timeline">
              <li>
                <Phone className="icon timeline-icon" />
                <div>
                  <strong>In development.</strong> Android first, iPhone after. There is no
                  download link yet.
                </div>
              </li>
              <li>
                <Check className="icon timeline-icon" />
                <div>
                  <strong>First release.</strong> Sign-in, profiles, friends, challenges, result
                  confirmation, the feed, clubs and Pakistan pros. Starting in Islamabad and
                  Rawalpindi.
                </div>
              </li>
              <li>
                <ArrowRight className="icon timeline-icon" />
                <div>
                  <strong>Later.</strong> Tournaments, badges and share cards.
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section closing" aria-labelledby="close-title">
        <div className="wrap closing-in">
          <h2 id="close-title">See you on the board.</h2>
          <p>Ratings you can trust, because both players signed off on every result.</p>
          <Link className="btn btn-primary" href="/how-it-works">
            See how it works
            <ArrowRight className="icon icon-sm" />
          </Link>
        </div>
      </section>
    </>
  );
}
