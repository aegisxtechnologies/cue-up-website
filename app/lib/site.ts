/**
 * Site-wide SEO settings.
 *
 * The domain is not decided yet. Set NEXT_PUBLIC_SITE_URL (for example
 * https://cueup.pk) when building for hosting. Without it the build is a
 * preview: every page is marked noindex and robots.txt blocks crawling, so a
 * wrong address can never end up in search results.
 */
const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

export const SITE_URL = envUrl || "http://localhost:3000";
export const INDEXABLE = Boolean(envUrl);

export const SITE_NAME = "CueUp";
export const SITE_TAGLINE = "Snooker with your friends, scored fairly.";
export const SITE_DESCRIPTION =
  "CueUp is the snooker app for club players in Pakistan. Challenge a friend, both confirm the score, then the rating moves. Android first, starting in Islamabad and Rawalpindi.";

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "CueUp: snooker with your friends, scored fairly. Both players confirm the score, then the rating moves.",
};

export const absolute = (path: string) => `${SITE_URL}${path === "/" ? "" : path}` || SITE_URL;

/** Per-page metadata with a canonical link and matching Open Graph and Twitter fields. */
export function pageMeta({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      url: path,
      siteName: SITE_NAME,
      title: `${title} · ${SITE_NAME}`,
      description,
      locale: "en_PK",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${title} · ${SITE_NAME}`,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
