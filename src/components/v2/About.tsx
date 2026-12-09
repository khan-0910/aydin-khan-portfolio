"use client";

import { FadeIn, MaskLines, ScrollWords } from "./motion";

const C = "#edf0e4";
const P = "#b4f06c";
const s = { fill: "none", stroke: C, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* four objects that slide into the corners */
const Gear = () => (
  <svg viewBox="0 0 120 120" aria-hidden className="h-full w-full">
    <path
      d={Array.from({ length: 12 })
        .map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const b = a + Math.PI / 12;
          const p = (r: number, t: number) => `${(60 + r * Math.cos(t)).toFixed(1)} ${(60 + r * Math.sin(t)).toFixed(1)}`;
          return `${i ? "L" : "M"}${p(40, a)} L${p(52, a + 0.06)} L${p(52, b - 0.06)} L${p(40, b)}`;
        })
        .join(" ") + " Z"}
      {...s}
    />
    <circle cx="60" cy="60" r="14" {...s} />
    <circle cx="60" cy="60" r="5" fill={P} />
  </svg>
);
const Ball = () => (
  <svg viewBox="0 0 120 120" aria-hidden className="h-full w-full">
    <circle cx="60" cy="60" r="46" {...s} />
    <path d="M60 44 l15 11 -6 18 h-18 l-6 -18 Z" fill={P} />
    <path d="M60 14 v30 M75 55 l29 -9 M69 73 l18 25 M51 73 l-18 25 M45 55 l-29 -9" {...s} />
  </svg>
);
const Iron = () => (
  <svg viewBox="0 0 120 120" aria-hidden className="h-full w-full">
    <path d="M18 102 L60 60" {...s} strokeWidth="10" />
    <path d="M60 60 L84 36" {...s} />
    <path d="M84 36 L100 20" stroke={P} strokeWidth="3" strokeLinecap="round" />
    <path d="M96 30 q6 -8 0 -16 M106 34 q8 -10 0 -22" {...s} strokeOpacity="0.5" />
  </svg>
);
const Chip = () => (
  <svg viewBox="0 0 120 120" aria-hidden className="h-full w-full">
    <rect x="30" y="30" width="60" height="60" rx="6" {...s} />
    <rect x="46" y="46" width="28" height="28" rx="3" fill={P} />
    {[40, 52, 64, 76].map((v) => (
      <g key={v}>
        <line x1={v + 2} y1="18" x2={v + 2} y2="30" {...s} />
        <line x1={v + 2} y1="90" x2={v + 2} y2="102" {...s} />
        <line x1="18" y1={v + 2} x2="30" y2={v + 2} {...s} />
        <line x1="90" y1={v + 2} x2="102" y2={v + 2} {...s} />
      </g>
    ))}
  </svg>
);

const FACTS = [
  { k: "Studying", v: "B.Tech Mechatronics & Automation", d: "VIT Chennai · 2025 to 2029" },
  { k: "School", v: "National Public School, Chennai", d: "Grade 10 GPA 8.6 · SAT 1190" },
  { k: "Speaks", v: "English, Hindi, French, Tamil", d: "and learning Korean" },
];

export default function About() {
  return (
    <section id="about" aria-label="About me" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <FadeIn x={-80} y={0} delay={0.1} className="absolute left-[5%] top-[6%] hidden w-[170px] md:block">
        <div>
          <Gear />
        </div>
      </FadeIn>
      <FadeIn x={80} y={0} delay={0.15} className="absolute right-[6%] top-[8%] hidden w-[150px] md:block">
        <Ball />
      </FadeIn>
      <FadeIn x={-80} y={0} delay={0.25} className="absolute left-[3%] top-[44%] hidden w-[120px] md:block lg:left-[6%] lg:w-[140px]">
        <Iron />
      </FadeIn>
      <FadeIn x={80} y={0} delay={0.3} className="absolute right-[3%] top-[50%] hidden w-[120px] md:block lg:right-[6%] lg:w-[140px]">
        <Chip />
      </FadeIn>

      <h2 className="mega text-center text-[clamp(3.5rem,13vw,190px)]">
        <MaskLines textClassName="silver" lines={["About me"]} />
      </h2>

      <ScrollWords
        className="mt-12 max-w-[640px] text-center text-[clamp(1.15rem,2.2vw,1.6rem)] font-medium leading-[1.45] tracking-[-0.01em] md:mt-16"
        text="I'm Aydin. I like taking ideas apart to see how they work, then building them back into something real. Mechatronics is the perfect excuse: it's where a controller meets a mechanism, and where code makes something physical move. Most days that means code, some days a soldering iron, and on weekends, football."
      />

      <dl className="mt-16 grid w-full max-w-5xl grid-cols-1 border-t border-[var(--line)] md:mt-24 md:grid-cols-3">
        {FACTS.map((f, i) => (
          <FadeIn key={f.k} delay={i * 0.1} className={`py-6 md:px-8 md:py-8 ${i ? "border-t border-[var(--line)] md:border-l md:border-t-0" : ""}`}>
            <dt className="label text-[var(--fg)]/45">{f.k}</dt>
            <dd className="mt-3 text-[17px] font-medium leading-snug">{f.v}</dd>
            <dd className="mt-1 text-[14px] text-[var(--fg)]/55">{f.d}</dd>
          </FadeIn>
        ))}
      </dl>
    </section>
  );
}
