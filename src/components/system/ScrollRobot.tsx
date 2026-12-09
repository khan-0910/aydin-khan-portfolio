"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SITE } from "@/lib/siteConfig";

/*
 * A little robot arm that builds itself as you scroll:
 *   home        empty parts bin
 *   about       base + gears          (mechanical)
 *   skills      arm + wires + LED     (electrical)
 *   projects    head screen boots up  (software)
 *   activities  kicks a ball          (football)
 *   contact     waves                 (hello)
 * Wide screens: always on, in the empty left margin.
 * Laptops: there's no free margin, so it tucks into a tab on the left edge
 * and only slides out when someone clicks it.
 */

const SECTIONS = ["home", "about", "skills", "projects", "activities", "contact"] as const;
type Stage = (typeof SECTIONS)[number];

const CAPTION: Record<Stage, string> = {
  home: "scroll to build me ↓",
  about: "gears in ⚙",
  skills: "wired up ⚡",
  projects: "booted :)",
  activities: "kick!",
  contact: "hi! 👋",
};

const INK = "#1a1225";
/** Narrowest window where the full panel fits beside the 1280px content column. */
const WIDE = "(min-width: 1560px)";
const SPRING = { type: "spring", stiffness: 260, damping: 16 } as const;

function useStage(): number {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const onScroll = () => {
      const mid = innerHeight * 0.45;
      let s = 0;
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < mid) s = SECTIONS.indexOf(el.id as Stage);
      });
      setStage(s);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return stage;
}

function useWide(): boolean | null {
  const [wide, setWide] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = matchMedia(WIDE);
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

export default function ScrollRobot() {
  const stage = useStage();
  const wide = useWide();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  if (!SITE.robot || wide === null) return null;

  const has = (s: Stage) => stage >= SECTIONS.indexOf(s);
  const at = SECTIONS[stage];
  const pop = (delay = 0) =>
    reduced
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
      : {
          initial: { opacity: 0, y: -40, scale: 0.6 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: -20, scale: 0.6 },
          transition: { ...SPRING, delay },
        };

  // arm pose per stage: kicking swings the lower arm, contact waves the upper arm
  const lower = at === "activities" ? [-8, 22, -8] : -8;
  const upper = at === "contact" ? [-30, 25, -30] : -18;
  const loop = (v: number | number[]) =>
    Array.isArray(v) && !reduced ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" as const } : SPRING;

  const panel = (
      <div className="pop w-[140px] rounded-xl bg-[#fffdf6] px-2 pb-2 pt-3">
        <svg viewBox="0 0 120 130" className="w-full overflow-visible">
          {/* bench line */}
          <line x1="4" y1="122" x2="116" y2="122" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />

          {/* parts bin (only before anything is built) */}
          <AnimatePresence>
            {stage === 0 && (
              <motion.g key="bin" {...pop()}>
                <path d="M30 96 h60 l-6 26 h-48 Z" fill="#dccfff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
                <circle cx="48" cy="92" r="6" fill="#ffd36e" stroke={INK} strokeWidth="2" />
                <rect x="58" y="84" width="8" height="14" rx="2" fill="#5fe0c0" stroke={INK} strokeWidth="2" />
                <path d="M74 90 l6 -8" stroke="#ff5d8f" strokeWidth="3" strokeLinecap="round" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* ABOUT: base and gears */}
          <AnimatePresence>
            {has("about") && (
              <motion.g key="base" {...pop()}>
                <rect x="24" y="104" width="72" height="18" rx="5" fill="#b3a4ff" stroke={INK} strokeWidth="2.5" />
                <g className="doodle-gear">
                  <circle cx="44" cy="113" r="6" fill="#ffd36e" stroke={INK} strokeWidth="2" strokeDasharray="3 2" />
                </g>
                <g className="doodle-gear doodle-gear-rev">
                  <circle cx="76" cy="113" r="5" fill="#ff8fb4" stroke={INK} strokeWidth="2" strokeDasharray="3 2" />
                </g>
                <circle cx="60" cy="102" r="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* SKILLS: arm, wire and LED. PROJECTS: head boots. Arm poses for kick and wave. */}
          <AnimatePresence>
            {has("skills") && (
              <motion.g key="arm" {...pop(0.05)}>
                <motion.g
                  style={{ originX: "60px", originY: "102px", transformBox: "view-box" }}
                  animate={{ rotate: lower }}
                  transition={loop(lower)}
                >
                  <rect x="55" y="62" width="10" height="42" rx="5" fill="#5fe0c0" stroke={INK} strokeWidth="2.5" />
                  <path d="M66 98 C 76 90, 72 76, 66 68" fill="none" stroke="#ff5d8f" strokeWidth="2.5" strokeLinecap="round" />
                  <circle r="2.5" fill="#ff5d8f" className="doodle-motion">
                    <animateMotion dur="1.2s" repeatCount="indefinite" path="M66 98 C 76 90, 72 76, 66 68" />
                  </circle>
                  <circle cx="60" cy="62" r="6" fill="#fff" stroke={INK} strokeWidth="2.5" />
                  {/* LED on the elbow */}
                  <circle cx="72" cy="58" r="7" fill="#ff5d8f" className="doodle-glow" />
                  <circle cx="72" cy="58" r="3.5" fill="#ff8fb4" stroke={INK} strokeWidth="1.5" className="doodle-led" />

                  {/* upper arm + head */}
                  <motion.g
                    style={{ originX: "60px", originY: "62px", transformBox: "view-box" }}
                    animate={{ rotate: upper }}
                    transition={loop(upper)}
                  >
                    <rect x="56" y="28" width="8" height="36" rx="4" fill="#ffb38a" stroke={INK} strokeWidth="2.5" />
                    <rect x="40" y="8" width="40" height="26" rx="6" fill="#2b2140" stroke={INK} strokeWidth="2.5" />
                    <AnimatePresence mode="wait">
                      {has("projects") ? (
                        <motion.g key="on" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <circle cx="52" cy="19" r="2.5" fill="#5fe0c0" />
                          <circle cx="68" cy="19" r="2.5" fill="#5fe0c0" />
                          <path d="M53 25 q7 5 14 0" fill="none" stroke="#5fe0c0" strokeWidth="2" strokeLinecap="round" />
                        </motion.g>
                      ) : (
                        <motion.text key="off" x="60" y="25" textAnchor="middle" fontSize="9" fill="#b5a8ca" fontFamily="ui-monospace, monospace"
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          off
                        </motion.text>
                      )}
                    </AnimatePresence>
                    {/* antenna blinks once it's booted */}
                    <line x1="60" y1="8" x2="60" y2="1" stroke={INK} strokeWidth="2" />
                    <circle cx="60" cy="0" r="2.5" fill={has("projects") ? "#ffd36e" : "#b5a8ca"} className={has("projects") ? "doodle-led" : undefined} />
                  </motion.g>
                </motion.g>
              </motion.g>
            )}
          </AnimatePresence>

          {/* ACTIVITIES: the ball it kicks */}
          <AnimatePresence>
            {at === "activities" && (
              <motion.g
                key="ball"
                initial={{ x: 0, opacity: 0 }}
                animate={reduced ? { opacity: 1 } : { x: [0, 26, 0], opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="88" cy="115" r="6" fill="#fff" stroke={INK} strokeWidth="2" />
                <path d="M88 111 l3 2.5 l-1 3.5 h-4 l-1 -3.5 Z" fill={INK} />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        {/* progress pips: one per section */}
        <div className="mt-1 flex justify-center gap-1">
          {SECTIONS.slice(1).map((s, i) => (
            <span
              key={s}
              className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
              style={{ background: stage > i ? "#ff5d8f" : "#d6cbe3" }}
            />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={at}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="mt-1 text-center font-hand text-[17px] leading-none text-[#1a1225]"
          >
            {CAPTION[at]}
          </motion.p>
        </AnimatePresence>
      </div>
  );

  if (wide) {
    return (
      <aside aria-hidden className="pointer-events-none fixed bottom-6 left-4 z-40">
        {panel}
      </aside>
    );
  }

  // laptops: a slim tab on the left edge, inside the page padding
  return (
    <div className="fixed bottom-28 left-0 z-40 hidden lg:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Hide the robot" : "Show the robot that builds itself as you scroll"}
        title={open ? "Hide the robot" : "Build-a-robot"}
        className="pop flex w-7 flex-col items-center gap-1.5 rounded-r-lg border-l-0 bg-[#fffdf6] py-2 transition-[width] hover:w-8"
      >
        <svg viewBox="0 0 20 20" className="w-4" aria-hidden>
          <line x1="10" y1="1" x2="10" y2="5" stroke={INK} strokeWidth="2" />
          <rect x="2" y="5" width="16" height="12" rx="3" fill="#2b2140" stroke={INK} strokeWidth="2" />
          <circle cx="7" cy="11" r="1.6" fill={stage >= 3 ? "#5fe0c0" : "#b5a8ca"} />
          <circle cx="13" cy="11" r="1.6" fill={stage >= 3 ? "#5fe0c0" : "#b5a8ca"} />
        </svg>
        {SECTIONS.slice(1).map((s, i) => (
          <span
            key={s}
            aria-hidden
            className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
            style={{ background: stage > i ? "#ff5d8f" : "#d6cbe3" }}
          />
        ))}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            aria-hidden
            initial={reduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute bottom-0 left-10"
          >
            {panel}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
