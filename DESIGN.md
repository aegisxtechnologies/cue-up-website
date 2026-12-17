---
name: CueUp website
description: Five-page marketing site for CueUp, the snooker app where both players confirm the score before the rating moves.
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
rounded:
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "28px"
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

The website is the CueUp app laid flat on a page. It uses the same near-black wall, the same green for "confirmed", the same white primary button and the same Inter type, so a player who sees the site and then the app recognises one product. The design is a well-made standard app site in the manner of Chess.com: bold headlines, real app screens in dark phone frames, plain sections, nothing themed or costumed.

Proof beats decoration. The pages are built on the real app screens and one authored moment, a result card that goes from waiting to confirmed while the rating moves. Every name, club and rating shown is sample data and is labelled as such.

The site rejects neon glows, glass panels and decorative icon tiles. The baize scoreboard appears once, on Home, and its look stays inside that board.

**Key Characteristics:**
- Dark wall with one affirmative green; amber only for "waiting".
- Inter at every size; heavy, tightly tracked headlines; tabular figures for scores and ratings.
- Real app screens in phone frames as the main imagery.
- Five pages sharing one sticky header and one footer.
- One themed exception, kept at the owner's request: the club scoreboard on Home, a baize board where two friends' frames slide along rails.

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

**Scoreboard Font:** Big Shoulders Display 700/900 (self-hosted), used only inside the scoreboard for its headline, rail numbers and ratings.

### Hierarchy
- **Display** (800, clamp 42–84px, 1.02, -0.04em): one per page, the home hero headline and inner page titles (inner titles clamp 40–76px).
- **Headline** (800, clamp 32–52px, 1.08, -0.03em): section headings.
- **Title** (800, 18–24px, -0.02em): step, rule, club and pro names.
- **Lead** (400, clamp 18–21px, 1.55, max 34em): the paragraph under a page title, in Muted.
- **Body** (400, 17px, 1.6; 16px under 640px): supporting copy in Muted, max about 36em.
- **Label** (600–700, 13–15px): pills, nav, facts; tabular figures wherever numbers appear.

### Named Rules
**The Numbers Line Up Rule.** Scores, ratings and counts always use `font-variant-numeric: tabular-nums`.

## Layout

Content sits in a 1200px column with a fluid gutter (clamp 20–40px). Sections are separated by a fluid section space (clamp 72–136px). Feature sections are two equal columns, copy beside a phone on a radial-tinted panel, alternating sides; below 960px everything becomes one column with copy first. The home steps are three columns joined by a line that turns green at the last step; below 960px they stack with the line running down the left. Breakpoints: 960px (single column) and 640px (phone: stacked actions, smaller phones, single-column lists). The header is sticky at 68px; on narrow screens the page links move to a horizontally scrolling row under the logo.

## Elevation & Depth

Mostly flat with tonal layering: Wall, then Surface, then Surface Raised, each edged by a 1px line. Real shadows are reserved for objects that sit above the page.

**Shadow Vocabulary**
- Phone frame: `0 0 0 1px #000, 0 40px 80px -30px rgba(0,0,0,0.9), 0 20px 40px -24px rgba(47,203,94,0.18)`.
- Result card and score-entry card: `0 30px 60px -20px rgba(0,0,0,0.85)`.
- Primary button: `0 8px 24px -10px rgba(255,255,255,0.35)`, deeper on hover.

The sticky header uses `backdrop-filter: saturate(140%) blur(14px)` over 88% wall so content stays legible as it scrolls beneath; blur is not used anywhere else.

## Shapes

Soft, app-like corners: 10px nav items, 14px buttons and small panels, 18–20px list rows and cards, 24–28px large panels and phone backdrops, 32px for the closing panel, 999px for pills. Phone frames are 40px outside with a 32px screen. Borders are always full 1px lines, never one-sided.

## Components

**Primary button.** The one action per screen. White fill, near-black text, 52px tall, 14px radius, trailing arrow icon. Hover lifts 1px and deepens the glow; focus shows the green 2px ring.

**Quiet button.** Surface Raised fill with a 1px line, white text; used for secondary links inside panels (for example "Fair play rules").

**Text link.** Green Ink, bold, 48px touch height, trailing arrow that nudges 3px right on hover; underline on hover.

**Status pill.** Surface fill, 1px line, amber dot with a soft amber halo, text "In development. Android first, iPhone after." Not interactive.

**Header.** Sticky, the logo mark (red ball and cue ball, no tile) plus "CueUp" wordmark, five page links (Features, How it works, Clubs, Pakistan pros, Fair play), "Android first" status on the right. The current page gets Surface Raised and white text and `aria-current="page"`.

**Phone shot.** A real app screen (560 by 1212 webp) in the phone frame, always with alt text that says the data is sample data.

**Result card (signature).** Avatar, "You vs Hamza Ali", 15 reds best of 5, score 3–1; a status row that changes from the amber "Waiting for Hamza to confirm" to the green "Confirmed by both"; the rating rolls from 1200 to 1212 with a +12 chip (K = 24). Pure CSS; with reduced motion only the confirmed state shows.

**Scoreboard (signature, Home only).** A near-black frame (Surface, 30–36px radius) around a baize face (#123D22 with felt noise). A plate carries the headline in Big Shoulders Display and, on desktop, a cue ball rolling into the red. Two lanes, one per friend: avatar, name, a rail numbered 0 to 5 with a shaded snooker-ball marker for frames won, and the rating. A status row shows both confirmation ticks and the line "Confirmed by both. Ratings updated." The match plays once when the board scrolls into view (IntersectionObserver adds `.sb-live`), Replay plays it again, and reduced motion shows the finished match. All its classes are prefixed `sb-`.

**Practice table (Home).** A canvas snooker table (wood rail, cushions, baize, pockets) with real physics and a drawn two-piece cue. Controls live in a column on the LEFT of the table, never below it: spin ball, a vertical power stick you pull down and release, fine aim, chalk with a five-bar meter, re-rack. Desktop shows labels (196px column); below 1020px the column becomes a slim icon strip (64px, 52px on phones) and the table turns portrait under 640px. Classes are prefixed `pt-`.

**Friends leaderboard and feed (Home).** Two live panels in the feature rows instead of phone shots. Rows are Surface Raised with a 1px line; the visitor's row gets a green border. Names are editable inline (16px inputs, so phones don't zoom), each rating shows its tier, and a result slides rows to their new place. The feed mirrors the app's feed cards: avatar ring in the player's colour, break card in amber, result card with the winner's score in green, Shabash in amber when pressed. Classes `lb-` and `fd-`.

**Features page strip.** Each feature area is a header (numbered h2 and intro beside a two-column list of points with a top rule, the first one green) followed by a row of phone shots with captions. On phones the row scrolls sideways with snap and the next screen peeks in. A sticky chip bar under the header jumps between areas. Classes `fx-`.

**Tier ladder.** Seven cards that step up in height and green tint from Beginner to Snooker Legend; the top tier is amber. Two per row on phones, the last one full width.

**Steps.** Icon tile (Surface Raised, the last one green), heading with the step number in green ("1. Challenge"), muted description.

**Lists as rows.** Clubs and pros are rows on Surface with a 1px line: leading icon tile or avatar, name, then facts in label type.

**Notice.** Amber wash, amber border, info icon; used for "not an official PBSA ranking".

**FAQ.** Native `<details>` rows divided by lines, with a plus that rotates into a cross when open.

## Do's and Don'ts

### Do:
- **Do** label every app screen, name, club and rating as invented sample data, close to where it appears.
- **Do** keep the white primary button (#FFFFFF on #0A0A0A text) as the only filled button on a screen.
- **Do** use green (#2FCB5E) for confirmed and amber (#F2A24E) for waiting, consistently.
- **Do** keep sample stories consistent within a page (the hero card's 3–1 against Hamza matches the Play screen's recent match).
- **Do** draw icons as inline SVG, 24px grid, 2px stroke, round caps.
- **Do** keep touch targets at least 44–48px and the green 2px focus ring.

### Don't:
- **Don't** show betting, stakes, prizes or money anywhere.
- **Don't** present the Pakistan pros or any ranking as official or PBSA-endorsed.
- **Don't** put a small label or "Step 1" line above a heading; put the number in the heading.
- **Don't** use emoji or Unicode glyphs as icons, gradient text, glass panels or one-sided borders.
- **Don't** spread the scoreboard's baize, signage type or ball rails beyond the scoreboard itself.
- **Don't** name a CSS class after a Tailwind utility (`table`, `hidden`, `block`, `grid`, `flex`); Tailwind is imported and would style it.
