"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LINKS } from "./Hero";

/** A small pill pinned to the bottom of the screen once the hero is behind you. */
export default function FloatingNav() {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const onScroll = () => {
      // out of the way on the hero, and again at the footer so it never covers its links
      const atFooter = scrollY + innerHeight > document.documentElement.scrollHeight - 110;
      setShow(scrollY > innerHeight * 0.85 && !atFooter);
      // the section whose top most recently passed 45% of the screen
      let cur = "";
      let best = -Infinity;
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
        if (top < innerHeight * 0.45 && top > best) {
          best = top;
          cur = id;
        }
      }
      setActive(cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Sections"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2"
        >
          <div className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg-2)] p-1.5">
            <a href="#top" aria-label="Back to top" className="grid h-9 w-9 place-items-center rounded-full bg-[var(--fg)] font-[family-name:var(--font-display)] text-[12px] font-bold text-[var(--ink)]">
              AK
            </a>
            {LINKS.map((l) => {
              const on = active === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={on ? "true" : undefined}
                  className={`relative hidden rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors sm:block ${on ? "text-[var(--ink)]" : "text-[var(--fg)]/75 hover:text-[var(--fg)]"}`}
                >
                  {on && (
                    <motion.span layoutId="v2-nav-on" className="absolute inset-0 rounded-full bg-[var(--fg)]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{l.label}</span>
                </a>
              );
            })}
            <a href="#contact" className="rounded-full bg-[var(--accent)] px-4 py-2 text-[13px] font-semibold text-[var(--ink)] sm:ml-1">
              Say hi
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
