import { Check } from "./Icons";

/**
 * The one authored moment: a result notification that goes from waiting to
 * confirmed, and the rating moves. Pure CSS; reduced motion shows the final state.
 */
export default function ResultCard() {
  return (
    <div className="result" role="group" aria-label="Sample result">
      <div className="result-row">
        <span className="avatar avatar-amber" aria-hidden="true">HA</span>
        <div className="result-text">
          <p className="result-title">You vs Hamza Ali</p>
          <p className="result-meta">15 reds, best of 5</p>
        </div>
        <p className="result-score" aria-label="Score 3 to 1">
          3<span aria-hidden="true">–</span>1
        </p>
      </div>

      <div className="result-state">
        <p className="state-wait" aria-hidden="true">
          <span className="dot" />
          Waiting for Hamza to confirm
        </p>
        <p className="state-done">
          <Check className="icon icon-sm" />
          Confirmed by both
        </p>
      </div>

      <div className="result-rating">
        <span>Your rating</span>
        <span className="rating-num">
          <span className="rating-old" aria-hidden="true">1200</span>
          <span className="rating-new">1212</span>
          <span className="rating-delta">+12</span>
        </span>
      </div>
    </div>
  );
}
