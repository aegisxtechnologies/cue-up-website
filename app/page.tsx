import Link from "next/link";
import PhoneShot from "./components/PhoneShot";
import ResultCard from "./components/ResultCard";
import Scoreboard from "./components/Scoreboard";
import PracticeTable from "./components/PracticeTable";
import FriendsLadder from "./components/FriendsLadder";
import FeedDemo from "./components/FeedDemo";
import ShareWhatsApp from "./components/ShareWhatsApp";
import { ArrowRight, Ban } from "./components/Icons";

const FEATURE_INDEX = [
  { id: "start", t: "Getting started", d: "Profile, starting rating, clubs and friends" },
  { id: "feed", t: "Feed", d: "Updates, breaks, Shabash and comments" },
  { id: "challenges", t: "Challenges", d: "Format, frames, club and time" },
  { id: "results", t: "Results", d: "Enter, confirm or dispute, every match on record" },
  { id: "rating", t: "Rating", d: "Elo-style, seven named tiers" },
  { id: "friends", t: "Friends", d: "Head to head and the leaderboard" },
  { id: "clubs", t: "Clubs", d: "Tables, hours, members, suggest a club" },
  { id: "pros", t: "Pakistan pros", d: "Profiles from the news, follow in your feed" },
  { id: "profile", t: "Profile", d: "Stats, notifications and privacy" },
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">
              Snooker with your friends, <em>scored fairly.</em>
            </h1>
            <p className="lead">
              Challenge a friend. Both confirm the score. Then the rating moves. CueUp is the app
              for club players in Pakistan.
            </p>
            <div className="actions">
              <Link className="btn btn-primary" href="/how-it-works">
                See how it works
                <ArrowRight className="icon icon-sm" />
              </Link>
              <p className="status">
                <span className="dot" aria-hidden="true" />
                In development. Android first, iPhone after.
              </p>
            </div>
            <p className="hero-city">Starting in Islamabad and Rawalpindi.</p>
          </div>

          <div className="hero-art">
            <PhoneShot
              className="phone-back"
              src="/screens/leaderboard.webp"
              alt="Friends leaderboard screen of the CueUp app, with sample data"
              lazy
            />
            <PhoneShot
              className="phone-front"
              src="/screens/play.webp"
              alt="Play screen of the CueUp app showing a rating, challenges and recent matches, with sample data"
              priority
            />
            <ResultCard />
          </div>
        </div>
        <p className="wrap sample-note">Sample data. Names, clubs and ratings in the app screens are invented.</p>
      </section>

      <Scoreboard />

      <section className="section feature" aria-labelledby="ranked-title">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="ranked-title">Your friends, ranked.</h2>
            <p>
              The friends leaderboard sorts your circle by rating, and every rating carries a tier,
              from Beginner to Snooker Legend. Results you confirm on the board above land here.
              Rename anyone to one of your own friends, or add someone new.
            </p>
            <ul className="ticks">
              <li>Pick your starting rating when you join</li>
              <li>Seven named tiers to climb</li>
              <li>Your head to head against every friend</li>
              <li>Invite friends with a WhatsApp link</li>
            </ul>
            <Link className="text-link" href="/features#friends">
              Friends and ratings in the app
              <ArrowRight className="icon icon-sm" />
            </Link>
          </div>
          <div className="feature-live">
            <FriendsLadder />
          </div>
        </div>
      </section>

      <section className="section feature feature-flip" aria-labelledby="feed-title">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="feed-title">Shabash for every big break.</h2>
            <p>
              The feed shows results, breaks and challenges from your friends and clubs. Confirmed
              results post themselves. Write your own post, add a break, and give a Shabash.
            </p>
            <ul className="ticks">
              <li>Post an update or a break</li>
              <li>Choose friends or your clubs</li>
              <li>Report spam, betting or fake scores</li>
            </ul>
            <Link className="text-link" href="/features#feed">
              The feed in the app
              <ArrowRight className="icon icon-sm" />
            </Link>
          </div>
          <div className="feature-live">
            <FeedDemo />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="table-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="table-title">Warm up on the practice table.</h2>
            <p>
              Tap the table to aim and follow the guide lines. Pull the power stick down, add
              spin, chalk your tip, and let go. Reds are worth 1 and colours 2 to 7. Just for fun:
              no money, no stakes.
            </p>
          </div>
          <PracticeTable />
        </div>
      </section>

      <section className="section feature feature-flip" aria-labelledby="clubs-title">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="clubs-title">Built for Pakistan&rsquo;s clubs.</h2>
            <p>
              Find a table near you, see how many tables a club has and when it is open, and pick
              it when you set up a match. CueUp starts in Islamabad and Rawalpindi.
            </p>
            <Link className="text-link" href="/clubs">
              Clubs on CueUp
              <ArrowRight className="icon icon-sm" />
            </Link>
          </div>
          <div className="feature-art">
            <PhoneShot
              src="/screens/clubs.webp"
              alt="Clubs screen of the CueUp app listing clubs by city, with sample data"
              lazy
            />
          </div>
        </div>
      </section>

      <section className="section feature" aria-labelledby="pros-title">
        <div className="wrap feature-grid">
          <div className="feature-copy">
            <h2 id="pros-title">Follow Pakistan&rsquo;s top players.</h2>
            <p>
              Six names from the news, with a line on each. Follow one and they show up in your
              feed. Profiles come from news reports. It is not an official PBSA ranking, and CueUp
              says so.
            </p>
            <Link className="text-link" href="/pros">
              See the Pakistan pros
              <ArrowRight className="icon icon-sm" />
            </Link>
          </div>
          <div className="feature-art">
            <PhoneShot
              src="/screens/pros.webp"
              alt="Pakistan pros screen of the CueUp app listing six players from news reports"
              lazy
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="all-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="all-title">Everything in the app.</h2>
            <p>Every part of CueUp, with real screens from the app.</p>
          </div>
          <ul className="fx-index">
            {FEATURE_INDEX.map((f) => (
              <li key={f.id}>
                <Link href={`/features#${f.id}`}>
                  <strong>{f.t}</strong>
                  <span>{f.d}</span>
                  <ArrowRight className="icon icon-sm" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="fair-title">
        <div className="wrap">
          <div className="band">
            <Ban className="icon band-icon" />
            <div>
              <h2 id="fair-title">No betting. No stakes. No money.</h2>
              <p>
                CueUp is for bragging rights. There is no money in it, and if someone posts about
                betting you can report it.
              </p>
            </div>
            <Link className="btn btn-quiet" href="/about">
              Fair play rules
            </Link>
          </div>
        </div>
      </section>

      <section className="section closing" aria-labelledby="close-title">
        <div className="wrap closing-in">
          <h2 id="close-title">See you on the board.</h2>
          <p>Know a friend who would play? Send them CueUp, and settle it on the table.</p>
          <ShareWhatsApp />
          <p className="status">
            <span className="dot" aria-hidden="true" />
            In development. Android first, iPhone after.
          </p>
        </div>
      </section>
    </>
  );
}
