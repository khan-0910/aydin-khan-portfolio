"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import IKArm from "./IKArm";
import { EASE, MaskLines } from "./motion";

export const LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const CV_HREF = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cv.pdf`;

/** "14:02 in Chennai", ticking. Rendered after mount so server and client agree. */
export function useChennaiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const time = useChennaiTime();
  const rise = (delay: number, y = 20) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section id="top" className="relative flex h-[100svh] min-h-[640px] flex-col overflow-hidden" aria-label="Introduction">
      <div aria-hidden className="blueprint pointer-events-none absolute inset-0" />

      {/* nav */}
      <motion.header {...rise(0, -20)} className="relative z-30 flex items-center justify-between gap-4 px-5 pt-5 md:px-12 md:pt-8">
        <a href="#top" aria-label="Aydin Khan, back to top" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] font-[family-name:var(--font-display)] text-[15px] font-bold tracking-tight">
          AK
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="grow-line text-[14px] font-medium text-[var(--fg)]/80 transition-colors hover:text-[var(--fg)]">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="label tnum text-[var(--fg)]/55">{time ? `${time} in Chennai` : " "}</p>
      </motion.header>

      {/* the name, huge, behind the arm */}
      <h1 className="mega relative z-10 mt-6 px-3 text-center text-[27vw] md:mt-4 md:text-[16.4vw]">
        <span className="sr-only">Aydin Khan</span>
        <span aria-hidden className="md:hidden">
          <MaskLines onLoad delay={0.15} textClassName="silver" lines={["Aydin", "Khan"]} />
        </span>
        <span aria-hidden className="hidden whitespace-nowrap md:block">
          <MaskLines onLoad delay={0.15} textClassName="silver" lines={["Aydin Khan"]} />
        </span>
      </h1>

      {/* the arm stands in front of the name */}
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
        className="pointer-events-none relative z-20 mx-auto -mt-4 w-[min(420px,88vw)] md:absolute md:-bottom-3 md:left-1/2 md:mt-0 md:w-[min(900px,62vw,calc((100svh-40px)*1.14))] md:-translate-x-1/2"
      >
        <IKArm className="w-full" />
      </motion.div>

      {/* bottom bar */}
      <div className="relative z-30 mt-auto flex items-end justify-between gap-6 px-5 pb-7 md:px-12 md:pb-10">
        <motion.div {...rise(0.45)} className="max-w-[300px]">
          <p className="label flex items-center gap-2 text-[var(--fg)]/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden />
            Class of &rsquo;29 · Chennai
          </p>
          <p className="mt-3 text-[15px] leading-snug text-[var(--fg)]/85 md:text-[17px]">
            Mechatronics &amp; Automation student at VIT Chennai. I build things that move, blink and (usually) work.
          </p>
          <div className="mt-5 sm:hidden">
            <a href="#work" className="pill pill-solid">
              See my work
              <span className="knob"><Arrow /></span>
            </a>
          </div>
        </motion.div>
        <motion.div {...rise(0.6)} className="hidden flex-col items-end gap-3 sm:flex">
          <a href="#work" className="pill pill-solid">
            See my work
            <span className="knob"><Arrow /></span>
          </a>
          <a href={CV_HREF} className="grow-line text-[13px] text-[var(--fg)]/70 hover:text-[var(--fg)]">
            Download CV
          </a>
        </motion.div>
      </div>
    </section>
  );
}
