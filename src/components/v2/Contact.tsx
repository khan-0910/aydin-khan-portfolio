"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Arrow, CV_HREF, LINKS, useChennaiTime } from "./Hero";
import { FadeIn, MaskLines } from "./motion";

const EMAIL = "aydin.khan2025@vitstudent.ac.in";
const PHONE = "+91 7200092054";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** a signal trace that draws itself across the section as you scroll in */
function Trace() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.45"] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const d = "M0 60 H220 L240 20 L262 100 L284 8 L306 112 L328 60 H520 C560 60 580 30 620 30 S680 90 720 90 S800 60 860 60 H1000 L1016 44 H1060 L1076 60 H1400";
  return (
    <div ref={ref}>
    <svg viewBox="0 0 1400 120" preserveAspectRatio="none" className="h-[80px] w-full md:h-[120px]" aria-hidden>
      <path d={d} fill="none" stroke="rgb(245 239 230 / 0.12)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <motion.path
        d={d}
        fill="none"
        stroke="#b4f06c"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        style={reduced ? undefined : { pathLength: draw }}
      />
    </svg>
    </div>
  );
}

export default function Contact() {
  const time = useChennaiTime();
  return (
    <section id="contact" aria-label="Contact" className="sheet sheet-dark overflow-hidden pt-24 md:pt-32">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <p className="label text-[var(--fg)]/50">[ 04 ] Contact</p>
        <h2 className="mega mt-8 text-[clamp(3.4rem,12.5vw,200px)]">
          <MaskLines textClassName="silver" lines={["Let's build", "something"]} />
        </h2>
      </div>

      <div className="mt-10 md:mt-14">
        <Trace />
      </div>

      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 pb-20 pt-10 md:grid-cols-[1fr_auto] md:items-end md:px-10 md:pb-28">
        <FadeIn>
          <p className="max-w-[460px] text-[clamp(1.05rem,1.6vw,1.3rem)] leading-relaxed text-[var(--fg)]/75">
            Got a project, an internship or just a question? My inbox is open.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`mailto:${EMAIL}`} className="pill pill-solid">
              Say hi
              <span className="knob"><Arrow /></span>
            </a>
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="pill pill-ghost text-[var(--fg)]/85 hover:bg-[var(--fg)]/10">
              {PHONE}
            </a>
          </div>
          <p className="mt-5 break-all text-[14px] text-[var(--fg)]/55">{EMAIL}</p>
        </FadeIn>
        <FadeIn delay={0.1} className="flex flex-col gap-2 md:items-end">
          {[
            { label: "GitHub", href: "https://github.com/khan-0910" },
            { label: "Download CV", href: CV_HREF },
          ].map((l) => (
            <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="grow-line w-fit text-[clamp(1.2rem,2vw,1.6rem)] font-medium tracking-[-0.02em]">
              {l.label} <span aria-hidden className="text-[var(--accent)]">↗</span>
            </a>
          ))}
        </FadeIn>
      </div>

      <footer className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-5 py-7 text-[13px] text-[var(--fg)]/50 md:flex-row md:items-center md:justify-between md:px-10">
          <span>© {new Date().getFullYear()} Aydin Khan</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="grow-line hover:text-[var(--fg)]">
                {l.label}
              </a>
            ))}
            <a href={`${BASE}/privacy`} className="grow-line hover:text-[var(--fg)]">Privacy</a>
            <a href={`${BASE}/terms`} className="grow-line hover:text-[var(--fg)]">Terms</a>
          </nav>
          <span className="label tnum">{time ? `${time} in Chennai` : " "}</span>
        </div>
      </footer>
    </section>
  );
}
