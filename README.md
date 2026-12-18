# CueUp website

Project folder for the CueUp website (Firebase project: cueup-b02a0).

## Pages

Home (`/`), Features (`/features`), How it works (`/how-it-works`), Clubs (`/clubs`), Pakistan pros (`/pros`) and About and fair play (`/about`).

Home has four things to play with, and the first three tell one story:

- **Scoreboard**: you against a friend you pick. Set the frames, send, then confirm or dispute as your friend. Confirming moves both ratings on the leaderboard and posts the result to the feed. The first time it scrolls into view it replays the hero match (You 3–1 Hamza, +16) without changing anything.
- **Friends leaderboard**: rename players, record a result between two friends, add a friend with a starting rating (with Undo if you remove one); the list re-sorts and tiers change.
- **Feed**: post an update or a break, give Shabash; confirmed results post themselves.
- **Practice table**: snooker physics (cushions, pockets, top/back and side spin), a ghost-ball aim guide, a cue you pull back with the power stick, chalk and miscues. Controls sit on the left of the table. "Play full screen" fills the screen and turns sideways on phones that allow it.

The scoreboard, leaderboard and feed share one sample circle (`app/components/circle.ts`), saved in the visitor's browser only. It starts just after the hero card's match: You 1216, Hamza 1294.

Rating rules (K = 24, starting ratings, tiers) live in `app/lib/rating.ts`. The Features page uses 30 screens from the app prototype in `public/screens/`; each opens large when tapped. The Clubs page shows the clubs list, a club page and "Suggest a club". A "Share on WhatsApp" link sits in the Home closing and the footer.

## Run and build

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## SEO: set the domain before going live

The domain is not decided yet, so the site address comes from an environment variable:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
```

- **With it set:** canonical links, Open Graph and Twitter previews, `sitemap.xml`, `robots.txt` and the JSON-LD structured data all use that address, and pages are indexable.
- **Without it (preview builds):** every page is `noindex` and `robots.txt` blocks crawling, so a preview or wrong address never gets indexed.

What is in place: a unique title, description and canonical on each page, a 1200×630 share image (`public/og.png`), Organization, WebSite, MobileApplication and BreadcrumbList structured data, `sitemap.xml`, `robots.txt`, a web manifest with icons, a `noindex` 404 page, and `llms.txt`.

After launch:

1. Add the domain to Google Search Console and Bing Webmaster Tools and submit `https://your-domain/sitemap.xml`.
2. Check a page in the Rich Results Test and a share preview on WhatsApp.
3. When the Play Store listing exists, add its link to the site and to the MobileApplication data in `app/layout.tsx`.
