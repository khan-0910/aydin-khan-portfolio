"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade and rise into place once, when scrolled into view. */
export function FadeIn({
  children,
  delay = 0,
  x = 0,
  y = 28,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}) {
  const reduced = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

/** Each line rises from behind a mask. `lines` are broken by hand. */
export function MaskLines({
  lines,
  className = "",
  lineClassName = "",
  textClassName = "",
  delay = 0,
  onLoad = false,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  /** classes for the moving text itself (e.g. gradient text must live here, not on a parent) */
  textClassName?: string;
  delay?: number;
  /** animate on mount instead of on scroll */
  onLoad?: boolean;
}) {
  const reduced = useReducedMotion();
  const trigger = onLoad ? { animate: "in" } : { whileInView: "in", viewport: { once: true, margin: "0px 0px -8% 0px" } };
  return (
    <motion.span className={`block ${className}`} initial="out" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden ${lineClassName}`}>
          <motion.span
            className={`block ${textClassName}`}
            variants={
              reduced
                ? { out: { opacity: 0 }, in: { opacity: 1 } }
                : { out: { y: "105%" }, in: { y: "0%" } }
            }
            transition={{ duration: 1, delay: delay + i * 0.1, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {word}{" "}
    </motion.span>
  );
}

/** Words light up from dim to full as the paragraph scrolls through the viewport. */
export function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const words = text.split(" ");
  if (reduced) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}
