"use client";

import { FadeIn, MaskLines } from "./motion";

/* what I do, in my words */
const ITEMS = [
  {
    name: "Mechanical design",
    body: "Parts and assemblies in SolidWorks, plus a habit of drawing gears in lecture margins.",
  },
  {
    name: "Electronics",
    body: "Arduino builds with sensors, servos and LEDs. Breadboard first, solder once it actually works.",
  },
  {
    name: "Programming",
    body: "Python is my main language. I know the basics of Java, and I'm learning JavaScript by shipping real websites.",
  },
  {
    name: "Data and AI",
    body: "Turning messy public data into something useful: Premier League predictions, and NASA signals sorted into planets or noise.",
  },
  {
    name: "Building for people",
    body: "APTA's scholarship site is live. Real students apply on it, and real staff approve the funding.",
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-label="What I do" className="sheet sheet-light px-5 pb-36 pt-24 md:px-10 md:pb-48 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-6">
          <h2 className="mega text-[clamp(3.5rem,12vw,170px)] text-[var(--ink)]">
            <MaskLines lines={["What I do"]} />
          </h2>
          <p className="label mb-3 hidden text-[var(--ink)]/45 md:block">[ 02 ] Skills</p>
        </div>

        <ol className="mt-16 md:mt-24">
          {ITEMS.map((it, i) => (
            <FadeIn
              as="li"
              key={it.name}
              delay={i * 0.08}
              className="group grid grid-cols-[auto_1fr] items-start gap-x-6 border-t border-[var(--line-ink)] py-8 last:border-b md:gap-x-14 md:py-11"
            >
              <span className="mega tnum text-[clamp(3rem,9vw,128px)] leading-[0.8] text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent-ink)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1 md:pt-3">
                <div>
                  <h3 className="text-[clamp(1.15rem,2.2vw,2rem)] font-semibold tracking-[-0.015em]">{it.name}</h3>
                  <p className="mt-2 max-w-2xl text-[clamp(0.95rem,1.4vw,1.15rem)] leading-relaxed text-[var(--ink)]/62">{it.body}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </ol>

        <FadeIn className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-[var(--ink)]/70">
          <span className="label text-[var(--ink)]/45">Currently learning</span>
          <span>JavaScript</span>
          <span aria-hidden className="text-[var(--ink)]/25">/</span>
          <span>Unity and AR Foundation</span>
          <span aria-hidden className="text-[var(--ink)]/25">/</span>
          <span>Korean</span>
        </FadeIn>
      </div>
    </section>
  );
}
