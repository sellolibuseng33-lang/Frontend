import React, { useState } from "react";

/**
 * RatingStars props:
 * - value: number (current average or initial)
 * - onRate: function (rating) called when user clicks a star (optional)
 * - readOnly: boolean
 */
export default function RatingStars({ value = 0, onRate, readOnly = false }) {
  const [hover, setHover] = useState(0);
  const [val, setVal] = useState(value);

  const handleClick = (v) => {
    if (readOnly) return;
    setVal(v);
    if (onRate) onRate(v);
  };

  return (
    <div className="rating-stars" style={{display: "inline-block"}}>
      {[1,2,3,4,5].map((i) => {
        const filled = i <= (hover || val);
        return (
          <span
            key={i}
            onClick={() => handleClick(i)}
            onMouseEnter={() => !readOnly && setHover(i)}
            onMouseLeave={() => !readOnly && setHover(0)}
            style={{
              cursor: readOnly ? "default" : "pointer",
              fontSize: "1.15rem",
              color: filled ? "#ffbf00" : "#cfcfcf",
              marginRight: 4
            }}
            role="button"
            aria-label={`Rate ${i}`}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
