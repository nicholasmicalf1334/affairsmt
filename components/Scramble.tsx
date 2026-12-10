"use client";

import { useEffect, useState } from "react";

// A date that refuses to settle: digits flicker, then fall back to "??".
const MASK = "??.??.??";

export default function Scramble() {
  const [text, setText] = useState(MASK);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    const t = setInterval(() => {
      tick = (tick + 1) % 40;
      // ~1.5s of flicker, then ~1.5s resting on the mask
      if (tick >= 20) return setText(MASK);
      setText(MASK.replace(/\?/g, () => (Math.random() < 0.25 ? "?" : String(Math.floor(Math.random() * 10)))));
    }, 75);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="scramble" aria-label="Date to be announced">
      {text}
    </span>
  );
}
