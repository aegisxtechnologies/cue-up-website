# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js (static export) with TypeScript and Tailwind. The site is marketing-only: no signup, no forms, no backend calls. Hosting is undecided; Firebase Hosting is deliberately not enabled.

## Users

Primary: friend groups who play snooker at clubs in Pakistani cities (Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Quetta). They play a few times a week with the same people and want to keep the score between friends. Secondary, once the friend circle works: competitive players who chase a rating and a ranking. A visitor arrives from a WhatsApp link, a friend's share or search, on a phone, and decides in seconds whether CueUp is for them.

Job on the site: understand what CueUp is and that it is coming to Android first. There is no signup yet.

## Product Purpose

CueUp is a social app for snooker players in Pakistan. Friends challenge each other, play, both confirm the score, and a rating moves. It also has a small feed, a list of clubs and the Pakistan pros. The website exists to explain this before launch. Success is that a snooker player gets the idea in one scroll and recognizes the product when it ships.

## Positioning

Two things a neighbouring app could not truthfully copy: (1) ratings change only after both players confirm the score, so there are no fake results; (2) the app is built around Pakistan's clubs and Pakistan's top players, not a generic global ladder.

## Operating Context

The app (Flutter, Android first, iPhone after; Firebase backend) is in development and not released. Phase 1 covers sign-in, profile, friends, challenges, result confirmation, feed, clubs and Pakistan pros. Tournaments, badges and share cards are Phase 2. Friends join through WhatsApp invites. Typical match formats are 15 reds, 10 reds and 6 reds, best of 1, 3 or 5 frames. Audience is in Pakistan on mobile networks, so pages must load fast.

## Capabilities and Constraints

- Marketing site only: no login, booking or accounts on the web. No signup or waitlist for now (owner decision). The only call to action is the "In development. Android first, iPhone after." status; a store link can replace it at launch.
- Language: English only. Layout must not block a later Urdu version.
- Rating is Elo-style with K = 24 (an even match moves each player 12). New players pick a starting rating of 200, 600, 900, 1200, 1600, 2000 or 2400 after filling in their profile; after that only confirmed matches move it. A result counts only when the other player confirms it, with a dispute path (wrong frame count, we didn't play, wrong opponent, something else).
- Rating tiers: Beginner (below 400), Intermediate (400–799), Shotmaker (800–1199), Break Builder (1200–1599), Club Ace (1600–1999), Cue Master (2000–2399), Snooker Legend (2400+).
- Sign-in in the app is Google only. A player's email and phone number are never shown to another user. Friends are found through WhatsApp invites or phone contacts (numbers are only matched, nothing is shared).
- Moderation in Phase 1: report a post or player (spam, abuse, fake score, betting), block a user, choose who can challenge you (friends only or anyone).
- Source of truth for app features and screens: the prototype bundle (53 Phase 1 screens and `CueUp-Phase1-screens.html`) shared by the owner on 2026-12-17. Screens used on the site live in `public/screens/` as 560×1212 webp.
- No betting and no money in the product; the site must never suggest stakes, prizes or gambling.
- Pakistan pros data comes from news reports; the app says it is not an official PBSA ranking. The site must never present pros or ranks as official.
- No app store links exist yet. CueUp is the final store name.
- First launch city: Islamabad / Rawalpindi.
- Real clubs: the launch list is decided, but the names have not been provided yet. Until they are, the site keeps invented sample clubs, labelled as sample data.
- Undecided: domain, hosting.
- All names, clubs and ratings in the prototype screens are invented sample data. If screens appear on the site, label them as sample data.

## Brand Commitments

Name: CueUp. Logo exists: a green rounded tile with a white cue ball and a red ball, beside a bold "CueUp" wordmark in a clean sans (Inter). On the website header and footer the mark is shown without the green tile (just the red ball and cue ball), at the owner's request; the tile version stays for the app icon and browser favicon. The app's visual language is dark: background #0A0A0A, surfaces #141414 and #1E1E1E, green #2FCB5E as the affirmative color, red ball #B3261E, amber #F2A24E, coral #F0846C, blue #86B7F2, white primary buttons with dark text, Inter type. UI copy is plain English in sentence case, and buttons name their action. The website should read as the same product as the app.

## Evidence on Hand

- Brand files: icon, adaptive icon, wordmark (light and dark), notification icon (SVG and PNG) in the app project's brand folder.
- 53 PNG screens of the app and an overview image in the app project's screens folder, plus a working HTML prototype. All sample data is invented.
- Pakistan pros: six names from January 2026 news reports (Asif, Rana Irfan Mahmood, Asjad Iqbal, Shahid Aftab, Awaisullah Munir, Babar Masih).
- Not on hand: real users, real clubs, real match data, photos, testimonials, press, download counts, store links. Do not fabricate any of these.

## Product Principles

1. Both players agree before the score counts. Trust comes before fun.
2. Built for the table: one hand, low light, thirty seconds from "we finished" to "result entered".
3. Friends first.
4. Pakistan first, and honest about what is and is not official.
5. Play, never pay. No betting, no stakes, no money.

## Accessibility & Inclusion

Contrast at least 4.5:1 for text on the dark surfaces; touch targets at least 48 px; respect reduced motion; tabular figures for scores and ratings. English only for now, with layout ready for right-to-left Urdu later.
