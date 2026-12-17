/** CueUp's rating rules, from the app's PRODUCT.md and prototype. */

/** Elo K-factor. At equal ratings a win moves each player by 12. */
export const K = 24;

/** New players pick one of these after entering their profile details. */
export const STARTING_RATINGS = [200, 600, 900, 1200, 1600, 2000, 2400] as const;

export const TIERS = [
  { name: "Beginner", min: 0, start: 200 },
  { name: "Intermediate", min: 400, start: 600 },
  { name: "Shotmaker", min: 800, start: 900 },
  { name: "Break Builder", min: 1200, start: 1200 },
  { name: "Club Ace", min: 1600, start: 1600 },
  { name: "Cue Master", min: 2000, start: 2000 },
  { name: "Snooker Legend", min: 2400, start: 2400 },
] as const;

export function tierOf(rating: number) {
  let t: (typeof TIERS)[number] = TIERS[0];
  for (const x of TIERS) if (rating >= x.min) t = x;
  return t;
}

/** The range label for a tier, e.g. "1200–1599" or "2400+". */
export function tierRange(i: number) {
  const t = TIERS[i];
  const next = TIERS[i + 1];
  if (!next) return `${t.min}+`;
  if (t.min === 0) return `Below ${next.min}`;
  return `${t.min}–${next.min - 1}`;
}

/** Points the winner gains (and the loser drops) for one confirmed match. */
export function eloGain(winner: number, loser: number) {
  const expected = 1 / (1 + Math.pow(10, (loser - winner) / 400));
  return Math.round(K * (1 - expected));
}
