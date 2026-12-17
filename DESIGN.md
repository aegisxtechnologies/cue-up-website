# CueUp website: design

Direction: **The club scoreboard.** The page opens on a working scoreboard that plays the product's one rule: a result counts only when both players confirm it. Same product as the app, so it keeps the app's dark ground, green and white primary button.

## Tokens
- Wall `#0A0A0A`, surface `#141414`, surface-2 `#1E1E1E`, line `#2C2C2C` (from the app)
- Baize (board face, "no betting" band) `#123D22`, ink on baize `#7BE29A`
- Green `#2FCB5E` (confirmed, primary accent), amber `#F2A24E` (waiting, player 1), coral `#F0846C` (player 2), red ball `#B3261E`
- Muted text `#A0A0A0`
- Primary button: white fill, dark text, 48px+ touch target, radius 14

## Type
- Display: Big Shoulders Display 700/900, uppercase, tight leading. Used for headlines and the scoreboard numerals.
- Body and UI: Inter variable, the app's own face. Kept on purpose, because the site must read as the same product (the detector's "overused font" warning is accepted for this reason).

## Components
- **Board** (hero): baize face with felt noise inside a near-black frame. Two lanes with rails 0 to 5 and sliding markers, tick chips, a status line, ratings that count 1200 to 1211 / 1189 with +11 / -11 chips, Replay button. Pure CSS timeline; final state is shown with reduced motion. Labelled as a sample with invented names.
- **Steps**: three columns on desktop, each with a ball-coloured marker (red, white, green) on a shared bar; stacked with left markers on mobile.
- **Screens strip**: four real app screens (Play, Confirm, Leaderboard, Pros), rounded frames, sample-data note.
- **Pakistan section**: text and city plates (baize chips, display type) beside two fanned phones (Clubs behind, Feed in front). On scroll the phones fan out from a stack.
- **No-betting band**: full-width baize, display type, one line of explanation.
- **Status chip**: pill with an amber dot, "In development. Android first, iPhone after." Not interactive. The site is marketing-only, so there is no form or signup.

## Rules
- No betting, money or stakes imagery. Never imply an official PBSA ranking.
- All names, clubs and ratings shown are invented, and the page says so.
- English only. Android first, iPhone after.

## Motion
Pure CSS, no libraries, no JavaScript. Only transform, opacity and clip-path animate. Easing is exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`); there is no bounce.
- **Focal moment (hero, about 5s):** headline words rise out of masks; the cue ball rolls in and kisses the red (desktop); the two score markers are snooker balls that roll out along their rails; when Usman confirms, a green light sweeps the board, his tick ripples, and the ratings roll to 1211 / 1189 with +11 / -11. Replay restarts the match only.
- **How it works:** scroll-driven. The bar fills red, white, green as it enters and the three balls roll in along it, one after another.
- **Phones:** scroll-driven settle onto the table, staggered (desktop only); on hover the phone lifts, the figure stays still.
- **No-betting band:** the three lines wipe on left to right, staggered.
- **Closing board:** lifts into place.
- Scroll motion uses CSS `animation-timeline: view()` inside `@supports`; where unsupported, everything sits in its finished state.
- **Reduced motion:** every animation is off and the page shows the finished states (final scores, ratings, filled bar).

## Visuals
- Snooker balls are drawn in CSS (lit from the top left, tinted by `--c`): cue, red, yellow and pink for the players, red / white / green on the steps.
- The screens strip sits on a baize "table" in the same black frame as the hero board, with a faint baulk line and D.
- Phones use the real app screens (Play, Confirm, Leaderboard, Pros, Clubs, Feed) in a dark bezel.
- Do not name a CSS class `table`, `hidden`, `block` or anything else Tailwind already uses as a utility; the screens table is `.felt-table` for this reason. No photographs: the shell could not download any, so none are used.
