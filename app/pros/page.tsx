import Link from "next/link";
import JsonLd, { breadcrumbs } from "../components/JsonLd";
import { pageMeta, SITE_URL } from "../lib/site";
import PhoneShot from "../components/PhoneShot";
import { ArrowRight, Info } from "../components/Icons";

export const metadata = pageMeta({
  path: "/pros",
  title: "Pakistan snooker pros to follow",
  description:
    "Follow Pakistan's top snooker players in CueUp, including Mohammad Asif, Rana Irfan Mahmood and Asjad Iqbal. From news reports; not an official PBSA ranking.",
});

const PROS = [
  { initials: "MA", name: "Mohammad Asif", line: "National champion, Jan 2026", tone: "amber" },
  { initials: "RI", name: "Rana Irfan Mahmood", line: "National runner-up, Jan 2026 · Punjab", tone: "coral" },
  { initials: "AI", name: "Asjad Iqbal", line: "Former national champion · Sargodha", tone: "blue" },
  { initials: "SA", name: "Shahid Aftab", line: "Defending champion entering 2026", tone: "blue" },
  { initials: "AM", name: "Awaisullah Munir", line: "National finalist · Punjab", tone: "green" },
  { initials: "BM", name: "Babar Masih", line: "Former national No. 1 · Rawalpindi", tone: "green" },
];

export default function Pros() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Pakistan pros", path: "/pros" }], SITE_URL)} />
      <header className="page-head">
        <div className="wrap">
          <h1>Pakistan pros.</h1>
          <p className="lead">
            The players everyone at the club talks about. Follow one in CueUp and they show up in
            your feed next to your friends.
          </p>
          <p className="notice">
            <Info className="icon notice-icon" />
            <span>
              This is not an official PBSA ranking. The names and lines below come from news
              reports from January 2026, and the list is in no particular order.
            </span>
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="list-title">
        <div className="wrap pros-grid">
          <div>
            <h2 id="list-title" className="visually-hidden">
              Players
            </h2>
            <ul className="pro-list">
              {PROS.map((p) => (
                <li className="pro" key={p.name}>
                  <span className={`avatar avatar-lg avatar-${p.tone}`} aria-hidden="true">
                    {p.initials}
                  </span>
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.line}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="feature-art">
            <PhoneShot
              src="/screens/pros.webp"
              alt="Pakistan pros screen of the CueUp app with the not-official notice and six players"
            />
          </div>
        </div>
      </section>

      <section className="section closing" aria-labelledby="next-title">
        <div className="wrap closing-in">
          <h2 id="next-title">Your own climb starts with a friend.</h2>
          <p>Pick a starting rating, then earn every point the way the pros did: one frame at a time.</p>
          <Link className="btn btn-primary" href="/how-it-works">
            See how it works
            <ArrowRight className="icon icon-sm" />
          </Link>
        </div>
      </section>
    </>
  );
}
