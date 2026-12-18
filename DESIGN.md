---
name: CueUp website
description: Six-page marketing site for CueUp, the snooker app where both players confirm the score before the rating moves.
colors:
  wall: "#0A0A0A"
  surface: "#141414"
  surface-raised: "#1E1E1E"
  line: "#2C2C2C"
  line-soft: "#222222"
  text: "#F5F5F5"
  muted: "#A0A0A0"
  faint: "#8A8A8A"
  confirmed-green: "#2FCB5E"
  green-ink: "#7BE29A"
  waiting-amber: "#F2A24E"
  coral: "#F0846C"
  blue: "#86B7F2"
  white: "#FFFFFF"
  baize: "#123D22"
  baize-deep: "#0C2B18"
  felt-ink: "#B4DCC2"
  rail-wood: "#4A2C18"
  brass: "#D8B56A"
  ball-red: "#C2271F"
  ball-cue: "#F3EFE6"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(42px, 6.4vw, 84px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(32px, 4.2vw, 52px)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(18px, 1.6vw, 21px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
    fontFeature: "tnum"
  numerals:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(22px, 4vw, 48px)"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "28px"
  board: "30px"
  closing: "32px"
  phone: "40px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 5vw, 40px)"
  section: "clamp(72px, 11vw, 136px)"
  max-width: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.wall}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "52px"
  button-quiet:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "52px"
  status-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "52px"
  nav-link-current:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "44px"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "20px 24px"
  phone-frame:
    backgroundColor: "#050505"
    rounded: "40px"
    padding: "8px"
---

# Design System: CueUp website

## Overview

**Creative North Star: "The app, opened up"**

The website is the CueUp app laid flat on a page. It uses the same near-black wall, the same green for "confirmed", the same white primary button and the same Inter type, so a player who sees the site and then the app recognises one product. The design is a well-made standard app site in the manner of Chess.com: bold headlines, real app screens in dark phone frames, plain sections; the only themed pieces are the snooker demos on Home.

Proof beats decoration. The pages are built on the real app screens and one authored moment, a result card that goes from waiting to confirmed while the rating moves. Every name, club and rating shown is sample data and is labelled as such.

The site rejects neon glows, radial glow decoration, glass panels and decorative icon tiles. The snooker pieces (the baize scoreboard, the practice table and the tier ladder) keep their game look inside their own frames.

**Key Characteristics:**
- Dark wall with one affirmative green; amber only for "waiting".
- Inter at every size; heavy, tightly tracked headlines; tabular figures for scores and ratings.
- Real app screens in phone frames as the main imagery.
- Six pages sharing one sticky header and one footer.
- One sample story across Home: the hero card, the scoreboard, the friends leaderboard and the feed all read from one sample circle (`app/components/circle.ts`), so a result confirmed on the board moves the leaderboard and lands in the feed.
- Themed exceptions, kept at the owner's request: the club scoreboard and the practice table on Home, both baize and wood.

## Colors

A restrained dark palette taken straight from the app: neutrals carry the page, green means confirmed, amber means waiting.

### Primary
- **Confirmed Green** (#2FCB5E): confirmed results, the last step, the current step marker, icons in fair-play rules, the green half of the hero headline. Never a background for body text.
- **Green Ink** (#7BE29A): text links and green text on dark surfaces, where #2FCB5E would be too saturated for reading.

### Secondary
- **Waiting Amber** (#F2A24E): the "in development" dot, "waiting for confirmation" states, the not-official notice on the pros page.
- **Coral** (#F0846C) and **Blue** (#86B7F2): avatar rings and the "no betting" and "dispute" icons only.

### Neutral
- **Wall** (#0A0A0A): page background.
- **Surface** (#141414) and **Surface Raised** (#1E1E1E): panels, pills, phone backdrops, the current nav item.
- **Line** (#2C2C2C) and **Line Soft** (#222222): 1px borders and dividers.
- **Text** (#F5F5F5), **Muted** (#A0A0A0) for supporting copy, **Faint** (#8A8A8A) for sample-data notes and legal lines (5.9:1 on the wall).

### Named Rules
**The Green Means Confirmed Rule.** Green marks things that have been confirmed or are the action that completes the loop; it is never used as general decoration.

**The Wash, Not Fill Rule.** Status colours appear as a 12% wash behind tinted text (`rgba(47,203,94,0.12)`, `rgba(242,162,78,0.12)`), never as solid blocks behind body text.

## Typography

**Display, Body and Label Font:** Inter (self-hosted variable woff2), with system-ui fallbacks. It is the app's own face, used at every size so the site reads as the same product.

**Numerals Font:** Big Shoulders Display 700/900 (self-hosted), the scoreboard's signage. It sets the scoreboard headline and, elsewhere, big numbers only: ratings, scores, breaks, the table HUD and tier figures. Never running text, buttons or labels.

### Hierarchy
- **Display** (800, clamp 42–84px, 1.02, -0.04em): one per page, the home hero headline and inner page titles (inner titles clamp 40–76px).
- **Headline** (800, clamp 32–52px, 1.08, -0.03em): section headings.
- **Title** (800, 18–24px, -0.02em): rule, club and pro names, panel titles.
- **Lead** (400, clamp 18–21px, 1.55, max 34em): the paragraph under a page title, in Muted.
- **Body** (400, 17px, 1.6; 16px under 640px): supporting copy in Muted, max about 36em.
- **Label** (600–700, 13–15px): pills, nav, facts; tabular figures wherever numbers appear.

### Named Rules
**The Numbers Line Up Rule.** Scores, ratings and counts always use `font-variant-numeric: tabular-nums`.

## Layout

Content sits in a 1200px column with a fluid gutter (clamp 20–40px). Sections are separated by a fluid section space (clamp 72–136px). Feature sections are two equal columns, copy beside a phone on a radial-tinted panel, alternating sides; below 960px everything becomes one column with copy first. The live leaderboard and feed sit in the same rows with no panel around them. Home runs: hero, scoreboard, leaderboard, feed, practice table, clubs, pros, a contents list of the Features page, the no-betting band and the closing. Breakpoints: 960px (single column) and 640px (phone: stacked actions, smaller phones, single-column lists). The header is sticky at 68px; on narrow screens the page links move to a horizontally scrolling row under the logo.

## Elevation & Depth

Mostly flat with tonal layering: Wall, then Surface, then Surface Raised, each edged by a 1px line. Real shadows are reserved for objects that sit above the page.

**Shadow Vocabulary**
- Phone frame: `0 0 0 1px #000, 0 40px 80px -30px rgba(0,0,0,0.9), 0 20px 40px -24px rgba(47,203,94,0.18)`.
- Result card and score-entry card: `0 30px 60px -20px rgba(0,0,0,0.85)`.
- Primary button: `0 8px 24px -10px rgba(255,255,255,0.35)`, deeper on hover.

The sticky header uses `backdrop-filter: saturate(140%) blur(14px)` over 88% wall so content stays legible as it scrolls beneath; blur is not used anywhere else.

## Shapes

Soft, app-like corners: 10px nav items, 14px buttons and small panels, 16–20px list rows and cards, 22–28px large panels and phone backdrops, 30–36px for the scoreboard and table frames, 32px for the closing panel, 999px for pills. Phone frames are 40px outside with a 32px screen. Borders are always full 1px lines, never one-sided.

## Components

**Primary button.** The one action per screen. White fill, near-black text, 52px tall, 14px radius, trailing arrow icon. Hover lifts 1px and deepens the glow; focus shows the green 2px ring.

**Quiet button.** Surface Raised fill with a 1px line, white text; used for secondary links inside panels (for example "Fair play rules").

**Text link.** Green Ink, bold, 48px touch height, trailing arrow that nudges 3px right on hover; underline on hover.

**Status pill.** Surface fill, 1px line, amber dot with a soft amber halo, text "In development. Android first, iPhone after." Not interactive.

**Header.** Sticky, the logo mark (red ball and cue ball, no tile) plus "CueUp" wordmark, five page links (Features, How it works, Clubs, Pakistan pros, Fair play), "Android first" status on the right. The current page gets Surface Raised and white text and `aria-current="page"`.

**Phone shot.** A real app screen (560 by 1212 webp) in the phone frame, always with alt text that says the data is sample data.

**Result card (signature).** Avatar, "You vs Hamza Ali", 15 reds best of 5, score 3–1; a status row that changes from the amber "Waiting for Hamza to confirm" to the green "Confirmed by both"; the rating rolls from 1200 to 1216 with a +16 chip (K = 24: beating Hamza, rated 1310, is worth 16). The sample circle starts just after this match. Pure CSS; with reduced motion only the confirmed state shows.

**Scoreboard (signature, Home only).** A near-black frame (Surface, 30–36px radius) around a baize face (#123D22 with felt noise). A plate carries the headline "Put a score on the board." in Big Shoulders Display and, on desktop, a cue ball rolling into the red. Two lanes: you, and a friend picked from the sample circle with a real select dressed as the name (chevron, 16px so phones don't zoom). Each lane has an avatar ringed in the player's colour, the tier under the name, a rail numbered 0 to 5 with a snooker-ball marker in the player's colour, and the rating. A status row shows both confirmation ticks and what happens next. Confirming calls `circle.record`, so the leaderboard and feed below move too. The first time the board scrolls into view it replays your last match (the hero match on a first visit) without changing any data; controls are disabled for those four seconds, and reduced motion shows the finished match. The foot carries the sample-data note and a link to How it works. All its classes are prefixed `sb-`.

**Practice table (Home).** A canvas snooker table (wood rail, cushions, baize, pockets) with real physics and a drawn two-piece cue. Controls live in a column on the LEFT of the table, never below it: spin ball, a vertical power stick you pull down and release, fine aim, chalk with a five-bar meter, re-rack. Desktop shows labels (196px column); below 1020px the column becomes a slim strip (64px, 52px on phones) where every control keeps an 11px caption (Spin, Power, Aim, Chalk, Re-rack), and the table turns portrait under 640px. On phones held sideways (height up to 520px) the controls form two columns. "Play full screen" fills the screen with the table: a fixed layer, the Fullscreen API where allowed and a landscape lock on phones that support it; Exit or Esc returns to the page. Classes are prefixed `pt-`.

**Friends leaderboard and feed (Home).** Two live demos in the feature rows instead of phone shots, with no panel around them: rows and posts sit on the page as they do in the app. Rows are Surface Raised with a 1px line; the visitor's row gets a green border. Names are editable inline (16px inputs, so phones don't zoom), each rating shows its tier, and a result slides rows to their new place. "Record a result between friends" and "Add a friend" sit behind native disclosures, and removing a friend offers Undo until the next change. The feed mirrors the app's feed cards (the latest four): avatar ring in the player's colour, break card in amber, result card with the winner's score in green, Shabash in amber when pressed. Classes `lb-` and `fd-`.

**Features page strip.** Each feature area is a header (h2 and intro beside a two-column list of points with a top rule, the first one green) followed by a row of phone shots with captions. Rows with fewer screens get bigger phones (190–280px). Every screen opens large in a native modal dialog: previous and next, arrow keys, swipe, Esc or a tap outside to close, focus back on the screen you opened. On phones the row scrolls sideways with snap and the next screen peeks in. A sticky chip bar under the header jumps between areas and marks the one you are reading (`aria-current`, green wash). Classes `fx-`.

**Contents list (Home).** "Everything in the app" is a ruled list of links to the Features areas: three columns on desktop, two on tablets and phones, descriptions hidden on phones. Not cards.

**Share on WhatsApp.** A link to `wa.me` with a short message and the site address (the configured domain, or the current address on preview builds). Primary button in the Home closing, quiet button in the footer, chat-bubble icon.

**Tier ladder.** Seven cards that step up in height and green tint from Beginner to Snooker Legend; the top tier is amber. Two per row on phones, the last one full width.

**Steps (How it works).** Numbered h2s ("1. Challenge a friend.") with the number in green; the order carries meaning, so the numbers stay. Home has no separate steps section: the scoreboard shows them.

**Fair play rules (About).** A ruled list with a leading icon per rule, in the about grid beside the heading. Not icon tiles above headings.

**Lists as rows.** Clubs and pros are rows on Surface with a 1px line: leading icon or avatar, name, then facts in label type.

**Closing panel.** Flat Surface with a 1px line and 32px corners; headline, one line, one action. No glow.

**Notice.** Amber wash, amber border, info icon; used for "not an official PBSA ranking".

**FAQ.** Native `<details>` rows divided by lines, with a plus that rotates into a cross when open.

## Do's and Don'ts

### Do:
- **Do** label every app screen, name, club and rating as invented sample data, close to where it appears.
- **Do** keep the white primary button (#FFFFFF on #0A0A0A text) as the only filled button on a screen.
- **Do** use green (#2FCB5E) for confirmed and amber (#F2A24E) for waiting, consistently.
- **Do** keep sample stories consistent: one sample circle feeds the hero card, scoreboard, leaderboard and feed, and the How it works rating example uses "You" and "Your friend" so it never contradicts Home's numbers.
- **Do** draw icons as inline SVG, 24px grid, 2px stroke, round caps.
- **Do** keep touch targets at least 44–48px and the green 2px focus ring.

### Don't:
- **Don't** show betting, stakes, prizes or money anywhere.
- **Don't** present the Pakistan pros or any ranking as official or PBSA-endorsed.
- **Don't** put a small label or "Step 1" line above a heading; put the number in the heading, and only where the order matters.
- **Don't** use radial glows as decoration, or nest a card inside a card inside a panel.
- **Don't** use emoji or Unicode glyphs as icons, gradient text, glass panels or one-sided borders.
- **Don't** spread the baize, wood or ball rails beyond the snooker pieces; Big Shoulders Display may set big numbers elsewhere, never running text.
- **Don't** name a CSS class after a Tailwind utility (`table`, `hidden`, `block`, `grid`, `flex`); Tailwind is imported and would style it.
