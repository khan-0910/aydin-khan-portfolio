"use client";

import { FadeIn, MaskLines } from "./motion";

const ENTRIES = [
  { year: "2024", title: "Tamil Nadu Clusters", org: "Statewide football tournament", detail: "Vice captain. We finished 8th out of 160 schools.", tag: "Sport" },
  { year: "2024", title: "Event manager, futsal", org: "School event committee", detail: "Ran the fixtures, the logistics and match day, start to finish.", tag: "Leadership" },
  { year: "2024", title: "TiE Entrepreneur Program", org: "IIT Madras Research Park", detail: "Selected for an entrepreneurship program at the research park.", tag: "Program" },
  { year: "2024", title: "SANMUN", org: "Model UN", detail: "Got a verbal mention for my part in committee debate.", tag: "Debate" },
  { year: "2023", title: "Chairman's Cup, Bangalore", org: "Interschool football tournament", detail: "Third place.", tag: "Sport" },
];

export default function Outside() {
  return (
    <section id="outside" aria-label="Outside class" className="sheet sheet-light px-5 pb-36 pt-24 md:px-10 md:pb-48 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="mega text-[clamp(3rem,10.5vw,150px)] text-[var(--ink)]">
            <MaskLines lines={["Off the", "bench"]} />
          </h2>
          <p className="mb-3 max-w-[280px] text-[15px] leading-snug text-[var(--ink)]/60">
            What I do when I'm not building something. Mostly football, sometimes a microphone.
          </p>
        </div>

        <ol className="mt-16 md:mt-24">
          {ENTRIES.map((e, i) => (
            <FadeIn
              as="li"
              key={e.title}
              delay={i * 0.07}
              className="group grid grid-cols-[64px_1fr] gap-x-5 border-t border-[var(--line-ink)] py-7 last:border-b md:grid-cols-[120px_1fr_1fr_120px] md:items-baseline md:gap-x-10 md:py-9"
            >
              <span className="label tnum pt-1 text-[var(--ink)]/50">{e.year}</span>
              <div>
                <h3 className="text-[clamp(1.15rem,2vw,1.75rem)] font-semibold tracking-[-0.015em] transition-colors duration-300 group-hover:text-[var(--accent-ink)]">
                  {e.title}
                </h3>
                <p className="mt-1 text-[15px] text-[var(--ink)]/55">{e.org}</p>
              </div>
              <p className="col-start-2 mt-3 text-[15px] leading-relaxed text-[var(--ink)]/75 md:col-start-auto md:mt-0">{e.detail}</p>
              <span className="label col-start-2 mt-3 text-[var(--ink)]/45 md:col-start-auto md:mt-0 md:text-right">{e.tag}</span>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
