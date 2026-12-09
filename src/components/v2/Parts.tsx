"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/*
 * The parts bin: two rows of component cards that slide in opposite
 * directions as you scroll. Line drawings in cream with one pink detail.
 */

const C = "#edf0e4";
const P = "#b4f06c";
const s = { fill: "none", stroke: C, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

type Part = { name: string; spec: string; art: ReactNode };

const PARTS: Part[] = [
  {
    name: "Arduino Uno",
    spec: "ATmega328P · 16 MHz",
    art: (
      <>
        <rect x="20" y="20" width="160" height="100" rx="8" {...s} />
        <rect x="70" y="52" width="60" height="22" rx="2" {...s} />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={60 + i * 9} y="26" width="5" height="8" fill={C} opacity="0.7" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x={86 + i * 9} y="106" width="5" height="8" fill={C} opacity="0.7" />
        ))}
        <rect x="10" y="34" width="26" height="22" rx="2" {...s} />
        <rect x="14" y="82" width="20" height="24" rx="3" {...s} />
        <circle cx="160" cy="44" r="3" fill={P} />
      </>
    ),
  },
  {
    name: "SG90 servo",
    spec: "180° · 1.8 kg·cm",
    art: (
      <>
        <rect x="48" y="44" width="104" height="56" rx="6" {...s} />
        <rect x="34" y="56" width="132" height="10" rx="3" {...s} />
        <circle cx="76" cy="44" r="14" {...s} />
        <path d="M76 44 L76 14" stroke={P} strokeWidth="9" strokeLinecap="round" />
        <circle cx="76" cy="44" r="4" fill={C} />
        <path d="M150 92 C 168 98, 172 112, 186 112" {...s} stroke={P} />
      </>
    ),
  },
  {
    name: "HC-SR04",
    spec: "ultrasonic · 2–400 cm",
    art: (
      <>
        <rect x="20" y="40" width="160" height="64" rx="6" {...s} />
        <circle cx="62" cy="72" r="24" {...s} />
        <circle cx="62" cy="72" r="14" {...s} strokeOpacity="0.5" />
        <circle cx="138" cy="72" r="24" {...s} />
        <circle cx="138" cy="72" r="14" {...s} strokeOpacity="0.5" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${46 - i * 10} ${30 - i * 8} q16 -12 32 0`} {...s} stroke={P} strokeOpacity={1 - i * 0.3} />
        ))}
        {[88, 96, 104, 112].map((x) => (
          <rect key={x} x={x} y="104" width="3" height="14" fill={C} />
        ))}
      </>
    ),
  },
  {
    name: "ESP32",
    spec: "dual core · Wi-Fi · BLE",
    art: (
      <>
        <rect x="50" y="18" width="100" height="110" rx="6" {...s} />
        <rect x="66" y="44" width="68" height="56" rx="3" {...s} />
        <path d="M62 30 h16 v-6 h10 v6 h10 v-6 h10 v6 h16" {...s} stroke={P} />
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={i}>
            <line x1="40" y1={36 + i * 9} x2="50" y2={36 + i * 9} {...s} />
            <line x1="150" y1={36 + i * 9} x2="160" y2={36 + i * 9} {...s} />
          </g>
        ))}
      </>
    ),
  },
  {
    name: "Breadboard",
    spec: "830 tie points",
    art: (
      <>
        <rect x="16" y="26" width="168" height="92" rx="6" {...s} />
        <line x1="16" y1="72" x2="184" y2="72" {...s} strokeOpacity="0.5" />
        {Array.from({ length: 14 }).map((_, i) =>
          [40, 50, 60, 84, 94, 104].map((y) => <circle key={`${i}-${y}`} cx={30 + i * 11.5} cy={y} r="1.6" fill={C} opacity="0.6" />),
        )}
        <path d="M53 50 C 60 20, 100 20, 110 94" {...s} stroke={P} />
      </>
    ),
  },
  {
    name: "NEMA 17",
    spec: "stepper · 1.8° per step",
    art: (
      <>
        <rect x="50" y="22" width="100" height="100" rx="12" {...s} />
        <circle cx="100" cy="72" r="30" {...s} />
        <circle cx="100" cy="72" r="8" fill={P} />
        {[[62, 34], [138, 34], [62, 110], [138, 110]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="4" {...s} />
        ))}
      </>
    ),
  },
  {
    name: "LED + 220 Ω",
    spec: "2 V · 20 mA",
    art: (
      <>
        <path d="M70 70 a20 20 0 0 1 40 0 v26 h-40 Z" {...s} />
        <rect x="64" y="96" width="52" height="8" rx="2" {...s} />
        <line x1="80" y1="104" x2="80" y2="128" {...s} />
        <line x1="100" y1="104" x2="100" y2="124" {...s} />
        <path d="M90 46 v-14 M70 52 l-10 -10 M110 52 l10 -10" {...s} stroke={P} />
        <rect x="128" y="64" width="44" height="16" rx="8" {...s} />
        {[138, 148, 158].map((x) => (
          <rect key={x} x={x} y="64" width="4" height="16" fill={x === 158 ? P : C} />
        ))}
      </>
    ),
  },
  {
    name: "16×2 LCD",
    spec: "I²C backpack",
    art: (
      <>
        <rect x="16" y="30" width="168" height="84" rx="6" {...s} />
        <rect x="30" y="46" width="140" height="52" rx="3" {...s} />
        <text x="40" y="68" fontSize="14" fontFamily="var(--font-mono)" fill={C}>HELLO, WORLD</text>
        <text x="40" y="88" fontSize="14" fontFamily="var(--font-mono)" fill={P}>TEMP 31.2C</text>
      </>
    ),
  },
  {
    name: "Spur gear",
    spec: "20 teeth · module 1",
    art: (
      <>
        <path
          d={Array.from({ length: 20 })
            .map((_, i) => {
              const a = (i / 20) * Math.PI * 2;
              const b = a + Math.PI / 20;
              const r1 = 44;
              const r2 = 54;
              const p = (r: number, t: number) => `${(100 + r * Math.cos(t)).toFixed(1)} ${(72 + r * Math.sin(t)).toFixed(1)}`;
              return `${i ? "L" : "M"}${p(r1, a)} L${p(r2, a + 0.04)} L${p(r2, b - 0.04)} L${p(r1, b)}`;
            })
            .join(" ") + " Z"}
          {...s}
        />
        <circle cx="100" cy="72" r="14" {...s} />
        <rect x="96" y="54" width="8" height="8" fill={P} />
      </>
    ),
  },
  {
    name: "Vernier caliper",
    spec: "0.02 mm resolution",
    art: (
      <>
        <rect x="16" y="56" width="170" height="20" rx="2" {...s} />
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={i} x1={40 + i * 5} y1="56" x2={40 + i * 5} y2={i % 5 ? 62 : 66} stroke={C} strokeWidth="1.2" />
        ))}
        <path d="M16 56 V20 h16 v36" {...s} />
        <path d="M96 76 V112 h-16 V76" {...s} stroke={P} />
        <path d="M96 56 V30 h-12 v26" {...s} stroke={P} />
      </>
    ),
  },
  {
    name: "Piezo buzzer",
    spec: "beeps at 2 kHz",
    art: (
      <>
        <circle cx="90" cy="72" r="38" {...s} />
        <circle cx="90" cy="72" r="6" fill={C} />
        <path d="M140 52 q14 20 0 40 M154 42 q22 30 0 60" {...s} stroke={P} />
        <line x1="78" y1="110" x2="78" y2="130" {...s} />
        <line x1="102" y1="110" x2="102" y2="130" {...s} />
      </>
    ),
  },
  {
    name: "Jumper wires",
    spec: "male to male, always tangled",
    art: (
      <>
        <path d="M24 110 C 60 10, 110 140, 176 34" {...s} />
        <path d="M24 92 C 80 20, 120 130, 176 54" {...s} stroke={P} />
        <path d="M24 74 C 70 140, 140 10, 176 76" {...s} strokeOpacity="0.6" />
        {[110, 92, 74].map((y) => (
          <rect key={y} x="14" y={y - 5} width="12" height="10" rx="2" fill={C} />
        ))}
      </>
    ),
  },
];

function Card({ part }: { part: Part }) {
  return (
    <figure className="group flex h-[210px] w-[300px] shrink-0 flex-col justify-between rounded-[22px] border border-[var(--line)] bg-[var(--bg-2)] p-5 md:h-[250px] md:w-[360px]">
      <svg viewBox="0 0 200 144" className="mx-auto h-[120px] w-auto transition-transform duration-500 group-hover:scale-105 md:h-[150px]" aria-hidden>
        {part.art}
      </svg>
      <figcaption className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-medium text-[var(--fg)]">{part.name}</span>
        <span className="label text-right text-[var(--fg)]/45">{part.spec}</span>
      </figcaption>
    </figure>
  );
}

export default function PartsBin() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const right = useTransform(scrollYProgress, [0, 1], ["-34%", "-8%"]);
  const left = useTransform(scrollYProgress, [0, 1], ["-8%", "-34%"]);
  const rowA = PARTS.slice(0, 6);
  const rowB = PARTS.slice(6);

  return (
    <section ref={ref} aria-label="Parts bin" className="relative overflow-hidden pb-24 pt-28 md:pb-36 md:pt-40">
      <div className="mb-10 flex items-end justify-between gap-6 px-5 md:mb-14 md:px-12">
        <p className="label text-[var(--fg)]/50">[ 01 ] On my desk</p>
        <p className="max-w-[300px] text-right text-[14px] leading-snug text-[var(--fg)]/60">
          The parts my projects are made of. Most of them have been wired backwards at least once.
        </p>
      </div>
      <ul className="sr-only">
        {PARTS.map((p) => (
          <li key={p.name}>
            {p.name}, {p.spec}
          </li>
        ))}
      </ul>
      {/* the rows repeat each part three times for the scroll, so they're hidden from screen readers */}
      <div className="flex flex-col gap-3" aria-hidden>
        {[
          { row: rowA, x: right },
          { row: rowB, x: left },
        ].map(({ row, x }, ri) => (
          <motion.div key={ri} style={reduced ? undefined : { x }} className="flex gap-3 will-change-transform">
            {[...row, ...row, ...row].map((p, i) => (
              <Card key={`${p.name}-${i}`} part={p} />
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
