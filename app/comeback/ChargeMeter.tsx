"use client";

import { useEffect, useState } from "react";

/**
 * Header battery that charges from 0 to 100 as the visitor scrolls the page.
 * Purely decorative (aria-hidden); no animation beyond following the scroll.
 */
export default function ChargeMeter() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 100;
      setPct(p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const cells = 5;
  const lit = Math.round((pct / 100) * cells);

  return (
    <div className="meter" aria-hidden="true">
      <span className="meter-battery">
        {Array.from({ length: cells }, (_, i) => (
          <span key={i} className={i < lit ? "on" : ""} />
        ))}
      </span>
      <span className="meter-pct">{pct}</span>
    </div>
  );
}
