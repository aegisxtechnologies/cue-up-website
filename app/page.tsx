import Board from "./components/Board";

const SCREENS = [
  { src: "/screens/play.webp", title: "Play", text: "Challenges, upcoming matches and your recent results." },
  { src: "/screens/confirm.webp", title: "Confirm result", text: "Your opponent checks the score, then confirms or disputes it." },
  { src: "/screens/leaderboard.webp", title: "Friends leaderboard", text: "Ratings update after both players confirm a result." },
  { src: "/screens/pros.webp", title: "Pakistan pros", text: "Players from news reports. Not an official PBSA ranking." },
];

export default function Home() {
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="CueUp home">
          <img src="/icon.svg" alt="" width="36" height="36" />
          <span>CueUp</span>
        </a>
        <nav aria-label="Sections">
          <a href="#how">How it works</a>
          <a href="#app">In the app</a>
          <a href="#pakistan">Pakistan</a>
        </nav>
      </header>

      <main id="top">
        <Board />

        <section id="how" className="wrap how" aria-labelledby="how-title">
          <h2 id="how-title">A result counts when both players say so.</h2>
          <div className="steps">
            <div className="steps-fill" aria-hidden="true" />
            <ol>
              <li>
                <span className="ball step-ball" aria-hidden="true"><i /></span>
                <h3>Challenge</h3>
                <p>Pick a friend, a club and a format: 15, 10 or 6 reds, best of 1, 3 or 5 frames.</p>
              </li>
              <li>
                <span className="ball step-ball" aria-hidden="true"><i /></span>
                <h3>Play and enter the score</h3>
                <p>Play your match. When you finish, one of you enters the score.</p>
              </li>
              <li>
                <span className="ball step-ball" aria-hidden="true"><i /></span>
                <h3>Confirm</h3>
                <p>
                  The other player confirms it and both ratings move. If the score is wrong, they
                  can dispute it instead. No confirmation, no rating change.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section id="app" className="wrap app" aria-labelledby="app-title">
          <div className="app-head">
            <h2 id="app-title">Your friends, ranked.</h2>
            <p>Challenge them, log the result, and watch the rating. Screens from the app in development.</p>
          </div>
          <div className="felt-table">
          <svg className="table-lines" viewBox="0 0 1200 700" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
            <path d="M190 0V700" />
            <path d="M190 215A135 135 0 0 1 190 485" />
            <circle cx="190" cy="350" r="5" />
          </svg>
          <ul className="screens">
            {SCREENS.map((s) => (
              <li key={s.title}>
                <figure>
                  <div className="shot">
                    <img src={s.src} alt={`${s.title} screen of the CueUp app, with sample data`} width="560" height="1212" />
                  </div>
                  <figcaption>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          </div>
          <p className="note">Sample data. Every name, club and rating in these screens is invented.</p>
        </section>

        <section id="pakistan" className="wrap pk" aria-labelledby="pk-title">
          <div className="pk-grid">
            <div className="pk-text">
              <h2 id="pk-title">Built for Pakistan&rsquo;s clubs.</h2>
              <p>
                Friends who play at clubs in Karachi, Lahore, Islamabad, Rawalpindi, Peshawar and
                Quetta meet a few times a week. CueUp keeps the score between them, so the argument
                about who is ahead has an answer.
              </p>
              <p>
                Follow Pakistan&rsquo;s top players too. Their profiles come from news reports, and
                CueUp says so. It is not an official PBSA ranking.
              </p>
              <ul className="cities" aria-label="Cities">
                {["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Peshawar", "Quetta"].map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="pk-phones">
              <div className="shot pk-back">
                <img src="/screens/clubs.webp" alt="Clubs screen of the CueUp app listing clubs by city, with sample data" width="560" height="1211" />
              </div>
              <div className="shot pk-front">
                <img src="/screens/feed.webp" alt="Feed screen of the CueUp app with friends' posts and a 101 break, with sample data" width="560" height="1211" />
              </div>
            </div>
          </div>
        </section>

        <section className="never" aria-labelledby="never-title">
          <div className="wrap">
            <h2 id="never-title">
              <span className="stamp">No betting.</span>
              <span className="stamp">No stakes.</span>
              <span className="stamp">No money.</span>
            </h2>
            <p>
              CueUp is for bragging rights. There is no money in it, and if someone posts about
              betting you can report it.
            </p>
          </div>
        </section>

        <section id="join" className="wrap join" aria-labelledby="join-title">
          <div className="join-board">
            <h2 id="join-title">See you on the board.</h2>
            <p>
              Ratings you can trust, because both players signed off on every result.
            </p>
            <p className="status-chip"><span aria-hidden="true" className="dot" />In development</p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <a className="brand" href="#top" aria-label="CueUp home">
            <img src="/icon.svg" alt="" width="28" height="28" />
            <span>CueUp</span>
          </a>
          <p>
            CueUp is a working name. It is not affiliated with the PBSA. Screens show invented sample
            data.
          </p>
        </div>
      </footer>
    </>
  );
}
