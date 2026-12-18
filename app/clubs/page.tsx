import Link from "next/link";
import JsonLd, { breadcrumbs } from "../components/JsonLd";
import { pageMeta, SITE_URL } from "../lib/site";
import PhoneShot from "../components/PhoneShot";
import { ArrowRight, MapPin } from "../components/Icons";

export const metadata = pageMeta({
  path: "/clubs",
  title: "Snooker clubs in Islamabad and Rawalpindi",
  description:
    "CueUp starts with snooker clubs in Islamabad and Rawalpindi. See tables, opening hours, members and which friends play there, pick your club when you challenge a friend, and suggest a club that is missing.",
});

const SAMPLE_CLUBS = [
  {
    name: "Margalla Cue Zone",
    area: "F-10 Markaz, Islamabad",
    tables: 5,
    hours: "3 PM to 12 AM",
    members: 64,
  },
  {
    name: "Pindi Frame Masters",
    area: "Saddar, Rawalpindi",
    tables: 4,
    hours: "2 PM to 1 AM",
    members: 51,
  },
];

export default function Clubs() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Clubs", path: "/clubs" }], SITE_URL)} />
      <header className="page-head">
        <div className="wrap">
          <h1>Find a table near you.</h1>
          <p className="lead">
            Every match on CueUp happens at a club. Find one near you, see who plays there, and pick
            it when you challenge a friend. CueUp starts in Islamabad and Rawalpindi.
          </p>
        </div>
      </header>

      <section className="section feature" aria-labelledby="list-title">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="list-title">Every club, in one list.</h2>
            <p>
              Search by name or filter by city. Each club shows where it is, how many tables it
              has and when it is open, so you know where to play before you set up a match.
            </p>
            <ul className="ticks">
              <li>Where it is, by area and city</li>
              <li>How many tables it has</li>
              <li>When it opens and closes</li>
              <li>How many players have joined</li>
            </ul>
          </div>
          <div className="feature-art">
            <PhoneShot
              src="/screens/clubs.webp"
              alt="Clubs screen of the CueUp app with a search field, city filters and a list of clubs, with sample data"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section feature feature-flip" aria-labelledby="page-title">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="page-title">A page for every club.</h2>
            <p>
              Open a club to see its tables, members and opening hours, and which of your friends
              play there. Join the clubs you play at, and they are the ones you pick from when you
              set up a match.
            </p>
            <ul className="ticks">
              <li>See which friends play there</li>
              <li>Browse the members</li>
              <li>Challenge here: the club is already filled in</li>
              <li>Join or leave whenever you like</li>
            </ul>
          </div>
          <div className="feature-art">
            <PhoneShot
              src="/screens/club-detail.webp"
              alt="Club page in the CueUp app with tables, members, opening hours, friends who play there and a Challenge here button, with sample data"
              lazy
            />
          </div>
        </div>
      </section>

      <section className="section feature" aria-labelledby="suggest-title">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="suggest-title">Missing your club? Suggest it.</h2>
            <p>
              Send the club&rsquo;s name, area and city, and the owner&rsquo;s number if you have
              it. CueUp checks each club before it appears, and club owners can claim their page
              later.
            </p>
            <ul className="ticks">
              <li>Checked before it goes live</li>
              <li>Owners can claim their page</li>
              <li>Any city, not only the first two</li>
            </ul>
          </div>
          <div className="feature-art">
            <PhoneShot
              src="/screens/suggest-club.webp"
              alt="Suggest a club screen in the CueUp app with club name, area, city and an optional owner's phone number, with sample data"
              lazy
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="twin-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="twin-title">Starting in the twin cities.</h2>
            <p>
              The first clubs on CueUp are in Islamabad and Rawalpindi. The two below are samples
              from the app in development; the real list replaces them before launch.
            </p>
          </div>
          <ul className="club-list">
            {SAMPLE_CLUBS.map((c) => (
              <li className="club" key={c.name}>
                <span className="club-icon" aria-hidden="true">
                  <MapPin />
                </span>
                <div className="club-main">
                  <h3>{c.name}</h3>
                  <p>{c.area}</p>
                </div>
                <dl className="club-facts">
                  <div>
                    <dt>Tables</dt>
                    <dd>{c.tables}</dd>
                  </div>
                  <div>
                    <dt>Open</dt>
                    <dd>{c.hours}</dd>
                  </div>
                  <div>
                    <dt>Members</dt>
                    <dd>{c.members}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <p className="sample-note">Sample clubs. Names, hours and member counts are invented.</p>
        </div>
      </section>

      <section className="section closing" aria-labelledby="next-title">
        <div className="wrap closing-in">
          <h2 id="next-title">Got a table? Challenge a friend.</h2>
          <p>Here is how a match goes from challenge to confirmed result.</p>
          <Link className="btn btn-primary" href="/how-it-works">
            See how it works
            <ArrowRight className="icon icon-sm" />
          </Link>
        </div>
      </section>
    </>
  );
}
