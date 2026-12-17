import Link from "next/link";
import JsonLd, { breadcrumbs } from "../components/JsonLd";
import PhoneShot from "../components/PhoneShot";
import Tiers from "../components/Tiers";
import { ArrowRight } from "../components/Icons";
import { pageMeta, SITE_URL } from "../lib/site";

export const metadata = pageMeta({
  path: "/features",
  title: "Features: feed, challenges, ratings, friends and clubs",
  description:
    "Every CueUp feature with real app screens: profile setup, the feed with Shabash, challenges, confirmed results and disputes, rating tiers, friends head to head, clubs, Pakistan pros and privacy.",
});

type Shot = { src: string; cap: string; alt: string };
type Area = {
  id: string;
  nav: string;
  title: string;
  intro: string;
  points: { t: string; d: string }[];
  shots: Shot[];
  extra?: "tiers";
  link?: { href: string; label: string };
};

const AREAS: Area[] = [
  {
    id: "start",
    nav: "Getting started",
    title: "Set up in a minute.",
    intro: "Sign in with Google, then tell CueUp who you are, where you play and who you play with.",
    points: [
      { t: "Your profile", d: "Full name, username, city and a photo. Your email and phone number are never shown to other players." },
      { t: "Your starting rating", d: "Pick the rating that fits your game, from Beginner at 200 to Snooker Legend at 2400." },
      { t: "Your clubs", d: "Tick the clubs you play at. You can change them later." },
      { t: "Your friends", d: "Invite them on WhatsApp or find them in your contacts. CueUp only matches phone numbers, and nothing is shared." },
    ],
    shots: [
      { src: "profile-setup", cap: "Your profile", alt: "Profile setup screen with name, username and city" },
      { src: "pick-club", cap: "Where do you play?", alt: "Pick your clubs screen with four clubs to choose from" },
      { src: "find-friends", cap: "Find your friends", alt: "Find friends screen with WhatsApp invite, contacts and people you may know" },
    ],
  },
  {
    id: "feed",
    nav: "Feed",
    title: "A feed for your snooker circle.",
    intro: "Results, breaks and challenges from your friends and clubs, in one place.",
    points: [
      { t: "Post an update or a break", d: "Say what happened at the table, mark it as an update or a break, and choose who sees it: your friends or your clubs." },
      { t: "Shabash and comments", d: "Give a Shabash to a good frame or a big break, and reply in the comments." },
      { t: "Share a result", d: "After a confirmed match, share the score card to your feed." },
      { t: "Hide, report or block", d: "Hide posts you don't want to see. Report spam, abuse, fake scores or betting. Block anyone." },
    ],
    shots: [
      { src: "feed", cap: "Feed", alt: "Feed screen with a 101 break, a challenge post and a result" },
      { src: "new-post", cap: "New post", alt: "New post screen with update or break type and friends or clubs audience" },
      { src: "post-comments", cap: "Post and comments", alt: "A result post with Shabash count and a comment" },
      { src: "report-post", cap: "Report a post", alt: "Report sheet with spam, abuse, fake score, betting and something else" },
    ],
  },
  {
    id: "challenges",
    nav: "Challenges",
    title: "Challenge anyone in your circle.",
    intro: "The Play tab holds your rating, the challenges waiting for you, upcoming matches and recent results.",
    points: [
      { t: "Pick a friend", d: "See each friend's rating and your record against them before you choose." },
      { t: "Set up the match", d: "15, 10 or 6 reds. Best of 1, 3 or 5. The club. Tonight, tomorrow or this weekend, with an optional message." },
      { t: "Accept or decline", d: "Your friend gets a notification. They accept, or decline with a reason: busy this week, not this format, or another time." },
      { t: "Cancel if plans change", d: "Cancel an upcoming match and your opponent is told. You can always challenge again." },
    ],
    shots: [
      { src: "play", cap: "Play", alt: "Play screen with rating, challenges for you, upcoming and recent matches" },
      { src: "challenge-who", cap: "Who do you want to play?", alt: "Friend picker with ratings and head-to-head records" },
      { src: "challenge-setup", cap: "Set up the match", alt: "Match setup with format, frames, club and time" },
      { src: "challenge-incoming", cap: "A challenge for you", alt: "Incoming challenge with Accept and Decline buttons" },
    ],
  },
  {
    id: "results",
    nav: "Results",
    title: "Enter the score. Your opponent confirms it.",
    intro: "A result only counts, and ratings only move, once the other player says it is right.",
    points: [
      { t: "Enter the result", d: "Count the frames each player won, add your highest break if you like, and submit." },
      { t: "Waiting for confirmation", d: "Nothing changes until your opponent confirms. You can send them a reminder." },
      { t: "Confirm or dispute", d: "Confirm and both ratings move. Or dispute: wrong frame count, we didn't play, wrong opponent, or something else." },
      { t: "Every match on record", d: "All your matches, filtered by won and lost, with the format, club, highest break and rating change." },
    ],
    shots: [
      { src: "enter-result", cap: "Enter result", alt: "Enter result screen with frame counters and highest break" },
      { src: "result-pending", cap: "Waiting for confirmation", alt: "Result waiting for the opponent to confirm, with a remind button" },
      { src: "confirm", cap: "Confirm result", alt: "Confirm result screen with Dispute and Confirm buttons" },
      { src: "dispute", cap: "Dispute", alt: "Dispute sheet asking what is wrong with the score" },
      { src: "matches", cap: "Matches", alt: "Matches list filtered by all, won and lost" },
    ],
  },
  {
    id: "rating",
    nav: "Rating",
    title: "A rating with seven named tiers.",
    intro:
      "CueUp's rating is Elo-style. At equal ratings a win is worth 12 points. Beat someone rated above you and you gain more; lose to someone below you and you drop more.",
    points: [
      { t: "You choose where you start", d: "Pick a starting rating when you sign up. After that, only confirmed matches move it." },
      { t: "Climb the tiers", d: "Your rating puts you in a tier, from Beginner to Snooker Legend. Win and you climb into the next one." },
    ],
    shots: [],
    extra: "tiers",
    link: { href: "/how-it-works", label: "How the rating moves" },
  },
  {
    id: "friends",
    nav: "Friends",
    title: "Your friends, head to head.",
    intro: "CueUp is built around the people you already play with.",
    points: [
      { t: "Friends list", d: "Every friend with their city, rating and your record against them. New friend requests show at the top." },
      { t: "Friend profile", d: "Their rating, your head-to-head score and every match you two have played. Challenge them from there." },
      { t: "Friends leaderboard", d: "Where you rank among your friends. Ratings update after both players confirm a result." },
      { t: "Report, block or remove", d: "Report a player for abuse or fake scores, block them so they can't see or challenge you, or remove a friend." },
    ],
    shots: [
      { src: "friends", cap: "Friends", alt: "Friends list with a friend request and head-to-head records" },
      { src: "friend-profile", cap: "Friend profile", alt: "Friend profile with rating, head to head and matches" },
      { src: "leaderboard", cap: "Friends leaderboard", alt: "Friends leaderboard ranked by rating" },
      { src: "user-menu", cap: "Report or block", alt: "Player menu with report, block and remove friend" },
    ],
  },
  {
    id: "clubs",
    nav: "Clubs",
    title: "Find a table near you.",
    intro: "Clubs are where the matches happen, so every challenge and result is tied to one.",
    points: [
      { t: "Clubs by city", d: "Search clubs or filter by city. Each one shows its tables, opening hours and members." },
      { t: "Club page", d: "Tables, members and hours, which of your friends play there, and a button to challenge someone at that club." },
      { t: "Suggest a club", d: "Missing your club? Suggest it. CueUp checks each club before it appears, and owners can claim their page later." },
    ],
    shots: [
      { src: "clubs", cap: "Clubs", alt: "Clubs list with city filters" },
      { src: "club-detail", cap: "Club page", alt: "Club page with tables, members, opening hours and friends who play there" },
      { src: "suggest-club", cap: "Suggest a club", alt: "Suggest a club form with name, area and city" },
    ],
    link: { href: "/clubs", label: "Clubs on CueUp" },
  },
  {
    id: "pros",
    nav: "Pakistan pros",
    title: "Follow Pakistan's top players.",
    intro: "Six names from January 2026 news reports, each with a short profile and its source.",
    points: [
      { t: "Pro profiles", d: "A few lines on each player and where the information comes from." },
      { t: "Follow", d: "Follow a player and they show up in your feed." },
      { t: "Not official", d: "This is not an official PBSA ranking, and the app says so on the page." },
    ],
    shots: [
      { src: "pros", cap: "Pakistan pros", alt: "Pakistan pros list with the not-official notice" },
      { src: "pro-profile", cap: "Pro profile", alt: "Pro profile with a short bio, source and Follow button" },
    ],
    link: { href: "/pros", label: "See the Pakistan pros" },
  },
  {
    id: "profile",
    nav: "Profile",
    title: "Your profile, notifications and privacy.",
    intro: "Your record in one place, and you decide who can reach you.",
    points: [
      { t: "Your stats", d: "Rating, matches played, wins and best break, with your friends, matches, leaderboard and clubs one tap away." },
      { t: "Notifications", d: "Challenges, results waiting for you, friend requests, Shabash, and new clubs near you. Turn each type on or off." },
      { t: "Privacy", d: "Choose who can challenge you, friends only or anyone, and manage the people you have blocked." },
      { t: "Help and rules", d: "Play fair: enter the real score and both players confirm. Contact the CueUp team on WhatsApp." },
      { t: "Your data, your call", d: "Sign out any time, or delete your account to remove your profile, rating, posts and match history." },
    ],
    shots: [
      { src: "profile", cap: "Profile", alt: "Profile screen with rating, played, won and best break" },
      { src: "notifications", cap: "Notifications", alt: "Notifications with a challenge, a result to confirm, a friend request and Shabash" },
      { src: "notification-settings", cap: "Notification settings", alt: "Notification toggles for challenges, results, friend requests and Shabash" },
      { src: "privacy", cap: "Privacy", alt: "Privacy screen with who can challenge you and blocked people" },
      { src: "help-rules", cap: "Help and rules", alt: "Help and rules screen with the play fair rule" },
    ],
  },
];

export default function Features() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Features", path: "/features" }], SITE_URL)} />
      <header className="page-head">
        <div className="wrap">
          <h1>Everything in the CueUp app.</h1>
          <p className="lead">
            Every screen below is from the Phase 1 app. Challenges, confirmed results, ratings, the
            feed, friends, clubs and the Pakistan pros, explained one part at a time.
          </p>
          <p className="sample-note fx-note">Names, clubs and ratings in the screens are invented sample data.</p>
        </div>
      </header>

      <nav className="fx-jump" aria-label="Features on this page">
        <div className="wrap">
          <ul>
            {AREAS.map((a) => (
              <li key={a.id}>
                <a href={`#${a.id}`}>{a.nav}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {AREAS.map((a, i) => (
        <section className="section fx-area" id={a.id} key={a.id} aria-labelledby={`${a.id}-title`}>
          <div className="wrap">
            <div className="fx-head">
              <div>
                <h2 id={`${a.id}-title`}>
                  <span className="step-n">{String(i + 1).padStart(2, "0")}</span> {a.title}
                </h2>
                <p className="fx-intro">{a.intro}</p>
                {a.link && (
                  <Link className="text-link" href={a.link.href}>
                    {a.link.label}
                    <ArrowRight className="icon icon-sm" />
                  </Link>
                )}
              </div>
              <dl className="fx-points">
                {a.points.map((p) => (
                  <div key={p.t}>
                    <dt>{p.t}</dt>
                    <dd>{p.d}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {a.extra === "tiers" && <Tiers />}

            {a.shots.length > 0 && (
              <ul className="fx-shots" aria-label={`${a.nav} screens`}>
                {a.shots.map((s) => (
                  <li key={s.src}>
                    <figure>
                      <PhoneShot src={`/screens/${s.src}.webp`} alt={`${s.alt}, with sample data`} lazy />
                      <figcaption>{s.cap}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="later-title">
        <div className="wrap">
          <div className="band fx-later">
            <div>
              <h2 id="later-title">Coming after launch.</h2>
              <p>Tournaments, badges and share cards are planned for Phase 2.</p>
            </div>
            <Link className="btn btn-quiet" href="/about">
              Fair play rules
            </Link>
          </div>
        </div>
      </section>

      <section className="section closing" aria-labelledby="close-title">
        <div className="wrap closing-in">
          <h2 id="close-title">Coming to Android first.</h2>
          <p>Starting with clubs in Islamabad and Rawalpindi.</p>
          <p className="status">
            <span className="dot" aria-hidden="true" />
            In development. Android first, iPhone after.
          </p>
        </div>
      </section>
    </>
  );
}
