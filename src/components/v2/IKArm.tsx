"use client";

import { useEffect, useRef } from "react";

/*
 * A two-link robot arm that reaches for the cursor.
 * Real inverse kinematics (law of cosines, elbow up), lerped joints,
 * a gripper that closes while you hold the mouse down, and a live readout.
 * Touch screens and idle cursors get an autonomous figure-eight instead.
 * Everything is written straight to the SVG from one rAF loop: no React
 * re-renders per frame.
 */

const W = 640;
const H = 560;
const SX = 320; // shoulder pivot
const SY = 404;
const L1 = 190;
const L2 = 165;
const REACH = L1 + L2 - 2;
const MIN = Math.abs(L1 - L2) + 12;
const FLOOR = 520;

const CREAM = "#edf0e4";
const INK = "#0e1a14";
const PANEL = "#244c3c";
const PINK = "#b4f06c";

const deg = (r: number) => (r * 180) / Math.PI;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** joint angles (radians, SVG y-down) that put the tip on (tx, ty) */
function solve(tx: number, ty: number) {
  let dx = tx - SX;
  let dy = Math.min(ty, SY + 70) - SY; // never reach through the floor
  let d = Math.hypot(dx, dy);
  const out = d > REACH;
  if (d < MIN) {
    const k = MIN / (d || 1);
    dx *= k;
    dy *= k;
    d = MIN;
  }
  if (out) {
    const k = REACH / d;
    dx *= k;
    dy *= k;
    d = REACH;
  }
  const c2 = Math.min(1, Math.max(-1, (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2)));
  const a2 = Math.acos(c2); // positive = elbow up on screen
  const a1 = Math.atan2(dy, dx) - Math.atan2(L2 * Math.sin(a2), L1 + L2 * Math.cos(a2));
  return { a1, a2, out };
}

export default function IKArm({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const upper = useRef<SVGGElement>(null);
  const fore = useRef<SVGGElement>(null);
  const fingerA = useRef<SVGGElement>(null);
  const fingerB = useRef<SVGGElement>(null);
  const target = useRef<SVGGElement>(null);
  const reachLine = useRef<SVGLineElement>(null);
  const readJ1 = useRef<SVGTSpanElement>(null);
  const readJ2 = useRef<SVGTSpanElement>(null);
  const readXY = useRef<SVGTSpanElement>(null);
  const status = useRef<SVGTextElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = matchMedia("(hover: none)").matches;

    // folded "parked" pose; the arm unfolds into tracking after load
    const cur = { a1: -Math.PI / 2 - 0.25, a2: 2.5, grip: 0 };
    const goal = { x: SX + 150, y: 200, grip: 0 };
    let lastMove = -1e9;
    let started = performance.now();
    let visible = true;
    let raf = 0;
    let frame = 0;

    const toSvg = (cx: number, cy: number) => {
      const m = svg.getScreenCTM();
      if (!m) return null;
      const p = new DOMPoint(cx, cy).matrixTransform(m.inverse());
      return { x: p.x, y: p.y };
    };

    const draw = (a1: number, a2: number, grip: number, out: boolean, tx: number, ty: number) => {
      upper.current?.setAttribute("transform", `translate(${SX} ${SY}) rotate(${deg(a1).toFixed(2)})`);
      fore.current?.setAttribute("transform", `translate(${L1} 0) rotate(${deg(a2).toFixed(2)})`);
      const open = 22 - grip * 18;
      fingerA.current?.setAttribute("transform", `rotate(${-open})`);
      fingerB.current?.setAttribute("transform", `rotate(${open})`);
      target.current?.setAttribute("transform", `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`);

      // tip position (forward kinematics) for the out-of-reach dashed line
      const ex = SX + L1 * Math.cos(a1) + (L2 + 34) * Math.cos(a1 + a2);
      const ey = SY + L1 * Math.sin(a1) + (L2 + 34) * Math.sin(a1 + a2);
      const line = reachLine.current;
      if (line) {
        line.setAttribute("x1", ex.toFixed(1));
        line.setAttribute("y1", ey.toFixed(1));
        line.setAttribute("x2", tx.toFixed(1));
        line.setAttribute("y2", ty.toFixed(1));
        line.style.opacity = out ? "0.7" : "0";
      }
      if (frame++ % 4 === 0) {
        const j1 = -deg(a1);
        const j2 = -deg(a2);
        const sign = (v: number) => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(1).padStart(5, "0");
        if (readJ1.current) readJ1.current.textContent = sign(j1) + "°";
        if (readJ2.current) readJ2.current.textContent = sign(j2) + "°";
        if (readXY.current) readXY.current.textContent = `${Math.round(tx - SX)}, ${Math.round(SY - ty)}`;
        if (status.current) status.current.textContent = out ? "OUT OF REACH" : grip > 0.5 ? "GRIP CLOSED" : "TRACKING";
      }
    };

    if (reduced) {
      const s = solve(SX + 160, 180);
      draw(s.a1, s.a2, 0, false, SX + 160, 180);
      if (status.current) status.current.textContent = "PARKED";
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const p = toSvg(e.clientX, e.clientY);
      if (!p) return;
      goal.x = p.x;
      goal.y = p.y;
      lastMove = performance.now();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") goal.grip = 1;
    };
    const onUp = () => {
      goal.grip = 0;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = (now - started) / 1000;
      // idle or touch: trace a slow figure-eight
      if (touch || now - lastMove > 2600) {
        goal.x = SX + 165 * Math.sin(t * 0.55);
        goal.y = 210 + 70 * Math.sin(t * 1.1);
        goal.grip = (Math.sin(t * 1.1) + 1) / 2 > 0.92 ? 1 : 0;
      }
      const s = solve(goal.x, goal.y);
      const k = t < 0.9 ? 0 : 0.12; // hold the parked pose for a beat, then unfold
      cur.a1 += wrap(s.a1 - cur.a1) * k;
      cur.a2 += wrap(s.a2 - cur.a2) * k;
      cur.grip += (goal.grip - cur.grip) * 0.25;
      draw(cur.a1, cur.a2, cur.grip, s.out, goal.x, goal.y);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(svg);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    started = performance.now();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      className={`overflow-visible ${className}`}
      role="img"
      aria-label="A two-joint robot arm that reaches toward your cursor, with live joint angles"
    >
      {/* floor with hatching, like a drawing's ground symbol */}
      <line x1="120" y1={FLOOR} x2="520" y2={FLOOR} stroke={CREAM} strokeOpacity="0.5" strokeWidth="2" />
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={i} x1={130 + i * 20} y1={FLOOR} x2={118 + i * 20} y2={FLOOR + 12} stroke={CREAM} strokeOpacity="0.22" strokeWidth="1.5" />
      ))}

      {/* out-of-reach dashed line + target reticle */}
      <line ref={reachLine} stroke={PINK} strokeWidth="1.5" strokeDasharray="4 6" style={{ opacity: 0, transition: "opacity .3s" }} />
      <g ref={target} style={{ pointerEvents: "none" }}>
        <circle r="11" fill="none" stroke={PINK} strokeWidth="1.5" />
        <path d="M-18 0h9M9 0h9M0 -18v9M0 9v9" stroke={PINK} strokeWidth="1.5" />
      </g>

      {/* base and turret */}
      <rect x="230" y="486" width="180" height="34" rx="8" fill={PANEL} stroke={CREAM} strokeWidth="2" />
      <text x="246" y="508" fontSize="11" letterSpacing="2" fill={CREAM} fillOpacity="0.55" fontFamily="var(--font-mono)">AK-01</text>
      {[250, 390].map((x) => (
        <circle key={x} cx={x + (x > 300 ? 0 : 0)} cy="503" r="4" fill="none" stroke={CREAM} strokeOpacity="0.6" strokeWidth="1.5" />
      ))}
      <path d={`M272 486 L292 ${SY + 26} H348 L368 486 Z`} fill={PANEL} stroke={CREAM} strokeWidth="2" strokeLinejoin="round" />

      {/* the arm: upper link, then the forearm nested inside it */}
      <g ref={upper} transform={`translate(${SX} ${SY}) rotate(-104)`}>
        <rect x="-20" y="-20" width={L1 + 40} height="40" rx="20" fill={PANEL} stroke={CREAM} strokeWidth="2" />
        <line x1="26" y1="0" x2={L1 - 26} y2="0" stroke={CREAM} strokeOpacity="0.25" strokeWidth="6" strokeLinecap="round" />
        <g ref={fore} transform={`translate(${L1} 0) rotate(143)`}>
          <rect x="-16" y="-15" width={L2 + 22} height="30" rx="15" fill={PANEL} stroke={CREAM} strokeWidth="2" />
          <line x1="22" y1="0" x2={L2 - 18} y2="0" stroke={CREAM} strokeOpacity="0.25" strokeWidth="5" strokeLinecap="round" />
          {/* wrist + gripper */}
          <g transform={`translate(${L2} 0)`}>
            <rect x="-4" y="-17" width="18" height="34" rx="5" fill={PANEL} stroke={CREAM} strokeWidth="2" />
            <g transform="translate(14 -10)">
              <g ref={fingerA} transform="rotate(-22)">
                <path d="M0 0 h26 l8 6 h-30 Z" fill={CREAM} />
              </g>
            </g>
            <g transform="translate(14 10)">
              <g ref={fingerB} transform="rotate(22)">
                <path d="M0 0 h26 l8 -6 h-30 Z" fill={CREAM} />
              </g>
            </g>
          </g>
          {/* elbow servo horn */}
          <circle r="22" fill={PINK} stroke={INK} strokeWidth="2" />
          <circle r="7" fill={INK} />
          <circle cx="0" cy="-14" r="2.2" fill={INK} />
          <circle cx="0" cy="14" r="2.2" fill={INK} />
        </g>
        {/* shoulder servo horn */}
        <circle r="27" fill={PINK} stroke={INK} strokeWidth="2" />
        <circle r="9" fill={INK} />
        {[0, 90, 180, 270].map((a) => (
          <circle key={a} cx={17 * Math.cos((a * Math.PI) / 180)} cy={17 * Math.sin((a * Math.PI) / 180)} r="2.4" fill={INK} />
        ))}
      </g>

      {/* live readout, set straight from the loop */}
      <g fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.5" fill={CREAM}>
        <text x="430" y="478" fillOpacity="0.45">J1</text>
        <text x="458" y="478"><tspan ref={readJ1}>+000.0°</tspan></text>
        <text x="430" y="498" fillOpacity="0.45">J2</text>
        <text x="458" y="498"><tspan ref={readJ2}>+000.0°</tspan></text>
        <text x="430" y="518" fillOpacity="0.45">XY</text>
        <text x="458" y="518"><tspan ref={readXY}>0, 0</tspan></text>
        <circle cx="122" cy="474" r="4" fill={PINK} className="blink" />
        <text ref={status} x="134" y="478" fillOpacity="0.7">TRACKING</text>
      </g>
    </svg>
  );
}
