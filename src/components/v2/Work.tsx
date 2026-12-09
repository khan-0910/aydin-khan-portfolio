"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { PROJECTS, type Project } from "@/lib/projects";
import { FEATURED } from "@/lib/featured";
import MedicalBoxVisual from "@/components/projects/visuals/MedicalBoxVisual";
import EcommerceVisual from "@/components/projects/visuals/EcommerceVisual";
import FootballVisual from "@/components/projects/visuals/FootballVisual";
import ExoplanetVisual from "@/components/projects/visuals/ExoplanetVisual";
import ArduinoVisual from "@/components/projects/visuals/ArduinoVisual";
import {
  AptaVisual,
  BrickVaultVisual,
  HolofoilVisual,
  LedgerVisual,
  LifeOSVisual,
  SmartStockVisual,
  TidelineVisual,
} from "@/components/projects/visuals/StudioVisuals";
import { Arrow } from "./Hero";
import { EASE, MaskLines } from "./motion";

const VISUALS: Record<Project["visual"], ComponentType> = {
  apta: AptaVisual,
  holofoil: HolofoilVisual,
  tideline: TidelineVisual,
  smartstock: SmartStockVisual,
  brickvault: BrickVaultVisual,
  lifeos: LifeOSVisual,
  ledger: LedgerVisual,
  medical: MedicalBoxVisual,
  ecommerce: EcommerceVisual,
  football: FootballVisual,
  exoplanet: ExoplanetVisual,
  arduino: ArduinoVisual,
};

const ALL: Project[] = [FEATURED, ...PROJECTS];

const STATUS_LABEL: Record<Project["status"], string> = {
  LIVE: "Live now",
  BUILT: "Built",
  "IN PROGRESS": "In progress",
  "STARTING SOON": "Starting soon",
};

/** links split into the one that opens the thing itself and the code */
function splitLinks(p: Project) {
  const links = p.links ?? [];
  return { visit: links.find((l) => l.label !== "REPO"), repo: links.find((l) => l.label === "REPO") };
}

function Card({
  p,
  i,
  still,
  onStory,
}: {
  p: Project;
  i: number;
  still: boolean;
  onStory: (p: Project) => void;
}) {
  const Visual = VISUALS[p.visual];
  const { visit, repo } = splitLinks(p);
  const done = p.milestones?.filter((m) => m.done).length ?? 0;
  const live = p.status === "LIVE";

  return (
    <div className="md:sticky md:h-[86vh]" style={{ top: `calc(9vh + ${i * 10}px)` }} data-still={still || undefined}>
      <article
        className="rounded-[32px] border border-[var(--line)] bg-[var(--bg-2)] p-4 sm:p-6 md:grid md:h-[76vh] md:grid-cols-[1fr_1.2fr] md:gap-10 md:rounded-[48px] md:p-8"
        aria-labelledby={`p-${p.id}`}
      >
        {/* words */}
        <div className="flex flex-col px-2 pb-2 pt-2 md:px-2 md:py-2">
          <div className="flex items-start justify-between gap-4">
            <span className="mega tnum text-[clamp(3.2rem,7vw,112px)] leading-[0.8] text-[var(--fg)]/30">{String(i + 1).padStart(2, "0")}</span>
            <span className={`label mt-2 flex items-center gap-2 rounded-full border px-3 py-1.5 ${live ? "border-[var(--accent)] text-[var(--accent)]" : "border-[var(--line)] text-[var(--fg)]/60"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-[var(--accent)]" : "bg-[var(--fg)]/50"}`} aria-hidden />
              {STATUS_LABEL[p.status]}
            </span>
          </div>
          <p className="label mt-8 text-[var(--fg)]/45">{p.category.toLowerCase()} · {p.year}</p>
          <h3 id={`p-${p.id}`} className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
            {p.name}
          </h3>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[var(--fg)]/70">{p.tagline}</p>

          {p.milestones && (
            <div className="mt-6 max-w-md">
              <div className="flex justify-between">
                <span className="label text-[var(--fg)]/45">Progress</span>
                <span className="label tnum text-[var(--fg)]/70">{done} of {p.milestones.length} steps</span>
              </div>
              <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-[var(--fg)]/10">
                <motion.div
                  className="h-full origin-left rounded-full bg-[var(--accent)]"
                  style={{ width: `${(done / p.milestones.length) * 100}%` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
                />
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-auto">
            {visit && (
              <a href={visit.href} target="_blank" rel="noreferrer" className="pill pill-solid">
                {live ? "Open the live site" : "Visit it"}
                <span className="knob"><Arrow /></span>
              </a>
            )}
            {repo && (
              <a href={repo.href} target="_blank" rel="noreferrer" className="pill pill-ghost text-[var(--fg)]/85 hover:bg-[var(--fg)]/10">
                Code on GitHub
              </a>
            )}
            <button type="button" onClick={() => onStory(p)} className="grow-line ml-1 text-[14px] font-medium text-[var(--fg)]/80 hover:text-[var(--fg)]">
              Read the story
            </button>
          </div>
        </div>

        {/* the project's own schematic */}
        <div className="mt-4 flex items-center justify-center rounded-[24px] bg-[var(--bg)] p-3 sm:p-5 md:mt-0 md:rounded-[36px]">
          <div className="w-full max-w-[620px]">
            <Visual />
          </div>
        </div>
      </article>
    </div>
  );
}

function Story({ p, onClose }: { p: Project; onClose: () => void }) {
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-title"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button type="button" aria-label="Close the story" onClick={onClose} className="absolute inset-0 cursor-default bg-[var(--bg)]/70" tabIndex={-1} />
      <motion.div
        initial={reduced ? { opacity: 0 } : { x: "100%" }}
        animate={reduced ? { opacity: 1 } : { x: 0 }}
        exit={reduced ? { opacity: 0 } : { x: "100%" }}
        transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
        className="relative h-full w-full max-w-[560px] overflow-y-auto bg-[var(--paper)] px-6 pb-16 pt-6 text-[var(--ink)] sm:px-10"
      >
        <div className="flex items-center justify-between">
          <span className="label text-[var(--ink)]/50">The story</span>
          <button ref={closeRef} type="button" onClick={onClose} className="pill pill-ghost text-[var(--ink)] hover:bg-[var(--ink)]/5">
            Close
          </button>
        </div>
        <h3 id="story-title" className="mt-10 font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
          {p.name}
        </h3>
        <p className="mt-4 text-[17px] leading-relaxed text-[var(--ink)]/70">{p.tagline}</p>
        <div className="mt-10 space-y-10">
          {p.sections.map((s, si) => (
            <section key={s.heading}>
              <p className="label flex items-center gap-3 text-[var(--ink)]/50">
                <span className="tnum">0{si + 1}</span>
                <span className="h-px w-10 bg-[var(--ink)]/25" aria-hidden />
                {s.heading.charAt(0) + s.heading.slice(1).toLowerCase()}
              </p>
              {s.body.map((line, bi) => (
                <p key={bi} className="mt-3 text-[16px] leading-relaxed">
                  {line}
                </p>
              ))}
            </section>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const [story, setStory] = useState<Project | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // the card on top of the stack; the ones buried under it pause their diagrams
  const [top, setTop] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setTop(Math.min(ALL.length - 1, Math.floor(v * ALL.length))));
  const built = ALL.filter((p) => p.status === "BUILT" || p.status === "LIVE").length;

  return (
    <section id="work" aria-label="Work" className="sheet sheet-dark px-4 pb-24 pt-24 sm:px-6 md:px-10 md:pb-40 md:pt-32">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-wrap items-end justify-between gap-6 px-1 md:px-2">
          <h2 className="mega text-[clamp(3.5rem,13vw,190px)]">
            <MaskLines textClassName="silver" lines={["Work"]} />
          </h2>
          <p className="label mb-3 text-[var(--fg)]/50">
            [ 03 ] {ALL.length} projects · {built} built · 1 live
          </p>
        </div>

        <div ref={ref} className="mt-14 flex flex-col gap-6 md:mt-20 md:gap-0">
          {ALL.map((p, i) => (
            <Card key={p.id} p={p} i={i} still={i < top} onStory={setStory} />
          ))}
        </div>
      </div>

      <AnimatePresence>{story && <Story key={story.id} p={story} onClose={() => setStory(null)} />}</AnimatePresence>
    </section>
  );
}
