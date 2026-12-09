"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE, STYLE_LABELS, STYLE_STORAGE_KEY, type SiteStyle } from "@/lib/siteConfig";

/* small hand-drawn icons, one per look */
function Icon({ style }: { style: SiteStyle }) {
  if (style === "day")
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
        <circle cx="10" cy="10" r="3.6" />
        <path d="M10 1.8v2.2M10 16v2.2M1.8 10H4M16 10h2.2M4.2 4.2l1.6 1.6M14.2 14.2l1.6 1.6M4.2 15.8l1.6-1.6M14.2 5.8l1.6-1.6" />
      </svg>
    );
  if (style === "night")
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
        <path d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a6.5 6.5 0 1 0 8.1 8.1Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M13.5 3.5l3 3L7 16H4v-3z" />
      <path d="M11.5 5.5l3 3" />
    </svg>
  );
}

type DocWithTransition = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

/**
 * The chunky rocker in the nav. Flipping it swaps the page's look; where the
 * browser supports it, the new look spreads out in a circle from the switch.
 */
export default function StyleSwitch({ compact = false }: { compact?: boolean }) {
  const [current, setCurrent] = useState<SiteStyle>(SITE.defaultStyle);
  const [hint, setHint] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = document.documentElement.dataset.style as SiteStyle | undefined;
    if (s && SITE.styles.includes(s)) setCurrent(s);
    // first visit only: point at the switch until it's been tried once
    if (compact) return;
    let tried = true;
    try {
      tried = localStorage.getItem(STYLE_STORAGE_KEY) !== null;
    } catch {
      /* storage blocked: skip the hint */
    }
    if (tried) return;
    const show = setTimeout(() => setHint(true), 1600);
    const hide = setTimeout(() => setHint(false), 14000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [compact]);

  if (!SITE.showStyleSwitch || SITE.styles.length < 2) return null;

  const apply = (next: SiteStyle, e: React.MouseEvent<HTMLButtonElement>) => {
    setHint(false);
    if (next === current) return;
    const root = document.documentElement;
    const commit = () => {
      root.dataset.style = next;
      setCurrent(next);
      try {
        localStorage.setItem(STYLE_STORAGE_KEY, next);
      } catch {
        /* private window: the switch still works for this visit */
      }
    };
    const doc = document as DocWithTransition;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduced) return commit();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--reveal-x", `${x}px`);
    root.style.setProperty("--reveal-y", `${y}px`);
    root.style.setProperty("--reveal-r", `${radius}px`);
    doc.startViewTransition(commit);
  };

  const idx = SITE.styles.indexOf(current);
  const size = compact ? 34 : 32;

  return (
    <div
      ref={ref}
      role="radiogroup"
      aria-label="Site look"
      className="relative flex items-center rounded-full border-2 border-[#4a3a63] bg-[#120c1d] p-[3px] shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)]"
    >
      {/* the sliding knob */}
      <motion.span
        aria-hidden
        className="absolute top-[3px] rounded-full border-2 border-[#1a1225] bg-[#ffd36e] shadow-[0_2px_0_#1a1225]"
        style={{ width: size, height: size }}
        animate={{ x: idx * size, backgroundColor: current === "night" ? "#b9a8ff" : current === "notebook" ? "#ffb3c7" : "#ffd36e" }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
      {SITE.styles.map((s) => (
        <button
          key={s}
          type="button"
          role="radio"
          aria-checked={current === s}
          aria-label={STYLE_LABELS[s]}
          title={STYLE_LABELS[s]}
          onClick={(e) => apply(s, e)}
          className={`relative z-10 grid place-items-center rounded-full transition-colors ${
            current === s ? "text-[#1a1225]" : "text-[#b5a8ca] hover:text-[#fbf3e8]"
          }`}
          style={{ width: size, height: size }}
        >
          <Icon style={s} />
        </button>
      ))}
      <AnimatePresence>
        {hint && (
          <motion.span
            aria-hidden
            initial={{ opacity: 0, y: -6, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="pop pointer-events-none absolute right-0 top-full mt-4 whitespace-nowrap rounded-md bg-[#fff1b8] px-3 py-1 font-hand text-[19px] leading-tight text-[#1a1225]"
          >
            ↑ psst, try Lights off or Notebook
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
