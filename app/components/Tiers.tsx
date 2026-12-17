import { TIERS, tierRange } from "../lib/rating";

/** The seven rating tiers as a climbing ladder. */
export default function Tiers() {
  return (
    <ol className="tiers" aria-label="Rating tiers">
      {TIERS.map((t, i) => (
        <li className="tier" key={t.name} style={{ "--tier": i } as React.CSSProperties}>
          <span className="tier-n" aria-hidden="true">
            {i + 1}
          </span>
          <strong className="tier-name">{t.name}</strong>
          <span className="tier-range">{tierRange(i)}</span>
          <span className="tier-start">Start at {t.start}</span>
        </li>
      ))}
    </ol>
  );
}
