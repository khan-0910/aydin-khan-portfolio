"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SITE } from "@/lib/siteConfig";

/** Room left around a doodle before it counts as touching something. */
const GAP = 12;

/**
 * True if anything a reader needs (text, images, buttons, cards) sits under
 * `box`. Decoration (aria-hidden, other doodles) doesn't count.
 */
function covers(box: DOMRect, root: HTMLElement): boolean {
  const hit = (q: DOMRect) =>
    q.width > 0 &&
    q.height > 0 &&
    q.left < box.right + GAP &&
    q.right > box.left - GAP &&
    q.top < box.bottom + GAP &&
    q.bottom > box.top - GAP;
  const ignored = (el: Element | null) => !el || !!el.closest("[aria-hidden='true'], [data-doodle]");

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.textContent?.trim() || ignored(n.parentElement)) continue;
    range.selectNodeContents(n);
    for (const q of range.getClientRects()) if (hit(q)) return true;
  }

  const wide = innerWidth * 0.95;
  for (const el of root.querySelectorAll("img, svg, canvas, video, button, a, input, .pop")) {
    if (ignored(el)) continue;
    const q = el.getBoundingClientRect();
    if (q.width < wide && hit(q)) return true;
  }
  return false;
}

/**
 * Positions a doodle in a section's margin. Desktop only, and it hides itself
 * whenever the window is too narrow for it to sit clear of the content.
 */
export function DoodleSlot({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [clear, setClear] = useState(false);

  useEffect(() => {
    const slot = ref.current;
    const root = slot?.closest("main");
    if (!slot || !root) return;

    let timer = 0;
    const check = () => {
      const box = slot.getBoundingClientRect();
      setClear(box.width > 0 && !covers(box, root));
    };
    const later = (ms = 150) => {
      clearTimeout(timer);
      timer = window.setTimeout(check, ms);
    };
    const onResize = () => later();

    check();
    document.fonts?.ready.then(check);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);
    addEventListener("resize", onResize);
    // headings and cards slide in when they scroll into view, so look again
    // each time the doodle comes on screen, once that motion has settled
    const io = new IntersectionObserver(([e]) => e.isIntersecting && later(1200));
    io.observe(slot);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
      io.disconnect();
      removeEventListener("resize", onResize);
    };
  }, []);

  if (!SITE.doodles) return null;
  return (
    <div
      ref={ref}
      data-doodle
      className={`pointer-events-none absolute z-10 hidden transition-opacity duration-300 xl:block ${className}`}
      style={{ visibility: clear ? "visible" : "hidden", opacity: clear ? 1 : 0 }}
    >
      {children}
    </div>
  );
}
