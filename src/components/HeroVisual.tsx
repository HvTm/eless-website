"use client";

import { motion } from "motion/react";

/*
 * "Effortless mechanics": a precision movement — three meshing gears that turn at
 * their true gear ratios inside an engraved watch-style bezel, with the ELESS E on
 * the centre plate. Pure SVG + CSS rotation, so it stays sharp and light.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Involute-ish gear outline (trapezoid teeth) centred on 0,0. Deterministic for SSR. */
function gearPath(teeth: number, pitch: number, module: number) {
  const tip = pitch + module;
  const root = pitch - module * 1.25;
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const at = (ang: number, r: number) => `${r2(Math.cos(ang) * r)} ${r2(Math.sin(ang) * r)}`;
    pts.push(at(a, root), at(a + step * 0.22, root), at(a + step * 0.34, tip), at(a + step * 0.66, tip), at(a + step * 0.78, root));
  }
  return `M${pts.join("L")}Z`;
}

const MODULE = 7;
const BIG = { teeth: 32, cx: 300, cy: 285 };
const MID = { teeth: 16, angle: -40 };
const SMALL = { teeth: 12, angle: 148 };
const BIG_PERIOD = 64; // seconds per revolution

const pitch = (t: number) => (MODULE * t) / 2;
const place = (g: { teeth: number; angle: number }) => {
  const d = pitch(BIG.teeth) + pitch(g.teeth);
  const a = (g.angle * Math.PI) / 180;
  return { cx: r2(BIG.cx + Math.cos(a) * d), cy: r2(BIG.cy + Math.sin(a) * d) };
};
const midPos = place(MID);
const smallPos = place(SMALL);

function Gear({
  cx,
  cy,
  teeth,
  period,
  reverse,
  spokes,
  accent,
  material = "brass",
  phase = 0,
}: {
  cx: number;
  cy: number;
  teeth: number;
  period: number;
  reverse?: boolean;
  spokes: number;
  accent?: boolean;
  material?: "brass" | "steel";
  phase?: number;
}) {
  const metal = `url(#${material})`;
  const p = pitch(teeth);
  const rim = p - MODULE * 2.4;
  const hub = Math.max(10, p * 0.22);
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${phase})`}>
      <g
        className={reverse ? "gear-ccw" : "gear-cw"}
        style={{ animationDuration: `${period}s` }}
      >
        <path d={gearPath(teeth, p, MODULE)} fill={metal} stroke="rgb(0 0 0 / 0.35)" strokeWidth="1" />
        {/* polished bevel just inside the teeth */}
        <circle r={p - MODULE * 1.6} fill="none" stroke="rgb(255 255 255 / 0.35)" strokeWidth="0.8" />
        {/* engraved pitch circle */}
        <circle r={p - MODULE * 0.9} fill="none" stroke="rgb(0 0 0 / 0.25)" strokeDasharray="1.5 3.5" />
        {/* rim + spoke cut-outs */}
        {/* open window between the spokes */}
        <circle r={rim} fill="var(--color-ink)" stroke="rgb(0 0 0 / 0.45)" strokeWidth="1.2" />
        <circle r={rim - 1.5} fill="none" stroke="rgb(255 255 255 / 0.12)" />
        {Array.from({ length: spokes }, (_, i) => (
          <rect
            key={i}
            x={hub - 2}
            y={-p * 0.06}
            width={rim - hub + 2}
            height={p * 0.12}
            rx={p * 0.05}
            transform={`rotate(${(360 / spokes) * i})`}
            fill={metal}
            stroke="rgb(0 0 0 / 0.3)"
          />
        ))}
        <circle r={hub} fill={metal} stroke={accent ? "var(--color-sky)" : "rgb(0 0 0 / 0.35)"} strokeWidth={accent ? 1.4 : 1} />
        <circle r={hub * 0.72} fill="none" stroke="rgb(0 0 0 / 0.25)" />
        {/* jewel bearing */}
        <circle r={hub * 0.38} fill="var(--color-sky)" />
        <circle r={hub * 0.38} fill="none" stroke="rgb(255 255 255 / 0.5)" strokeWidth="0.6" transform="translate(-1 -1)" />
      </g>
    </g>
  );
}

/** Watch-style bezel: 60 minute ticks, 12 indices, accented quarters. */
function Bezel() {
  const R = 252;
  return (
    <g transform={`translate(${BIG.cx} ${BIG.cy})`}>
      <circle r={R + 10} fill="none" stroke="rgb(255 255 255 / 0.08)" />
      <circle r={R - 22} fill="none" stroke="rgb(255 255 255 / 0.06)" />
      <g className="gear-ccw" style={{ animationDuration: "240s" }}>
        {Array.from({ length: 60 }, (_, i) => {
          const major = i % 5 === 0;
          const quarter = i % 15 === 0;
          return (
            <line
              key={i}
              x1={0}
              y1={-R}
              x2={0}
              y2={-R + (quarter ? 18 : major ? 12 : 6)}
              stroke={quarter ? "var(--color-red)" : major ? "rgb(255 255 255 / 0.55)" : "rgb(255 255 255 / 0.2)"}
              strokeWidth={quarter ? 3 : major ? 1.6 : 1}
              transform={`rotate(${i * 6})`}
            />
          );
        })}
      </g>
    </g>
  );
}

export function HeroVisual() {
  const bigP = pitch(BIG.teeth);
  return (
    <motion.div
      dir="ltr"
      initial={{ opacity: 0, scale: 0.94, rotate: -6 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.4, delay: 0.2, ease }}
      className="relative mx-auto aspect-[10/9] w-full max-w-[600px] select-none"
      aria-hidden="true"
    >
      {/* warm core glow */}
      <div className="absolute top-1/2 left-1/2 size-[62%] -translate-1/2 rounded-full bg-red/20 blur-[100px]" />
      <div className="absolute top-[18%] right-[14%] size-[22%] rounded-full bg-sky/10 blur-[70px]" />

      <svg viewBox="0 0 600 540" className="absolute inset-0 size-full overflow-visible" fill="none">
        <defs>
          {/* rose-gold and polished steel, derived from the peach and warm-white palette */}
          <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFE2C4" />
            <stop offset="0.35" stopColor="#F6B27A" />
            <stop offset="0.7" stopColor="#C98A57" />
            <stop offset="1" stopColor="#8E5634" />
          </linearGradient>
          <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFF3EA" />
            <stop offset="0.45" stopColor="#D9B3A8" />
            <stop offset="1" stopColor="#7A5650" />
          </linearGradient>
          <radialGradient id="plate" cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="rgb(255 255 255 / 0.10)" />
            <stop offset="1" stopColor="rgb(255 255 255 / 0)" />
          </radialGradient>
          <path id="engrave" d={`M ${BIG.cx - 218} ${BIG.cy} A 218 218 0 1 0 ${BIG.cx + 218} ${BIG.cy}`} />
        </defs>

        {/* engineering crosshair */}
        <g stroke="rgb(255 255 255 / 0.07)" strokeDasharray="3 7">
          <line x1="20" y1={BIG.cy} x2="580" y2={BIG.cy} />
          <line x1={BIG.cx} y1="10" x2={BIG.cx} y2="530" />
        </g>

        <Bezel />

        {/* engraved caption along the bezel */}
        <text className="fill-white/35" fontSize="10" letterSpacing="5" style={{ fontFamily: "var(--font-num)" }}>
          <textPath href="#engrave" startOffset="50%" textAnchor="middle">
            ELESS · EFFORTLESS MECHANICS · PRECISION ENGINEERED
          </textPath>
        </text>

        {/* drive train — mesh phases keep the teeth interlocked */}
        <Gear cx={smallPos.cx} cy={smallPos.cy} teeth={SMALL.teeth} period={(BIG_PERIOD * SMALL.teeth) / BIG.teeth} reverse spokes={3} phase={15} />
        <Gear cx={midPos.cx} cy={midPos.cy} teeth={MID.teeth} period={(BIG_PERIOD * MID.teeth) / BIG.teeth} reverse spokes={4} accent material="steel" phase={11} />
        <Gear cx={BIG.cx} cy={BIG.cy} teeth={BIG.teeth} period={BIG_PERIOD} spokes={6} />

        {/* centre plate with the ELESS mark (static over the turning wheel) */}
        <g transform={`translate(${BIG.cx} ${BIG.cy})`}>
          <circle r={bigP * 0.42} fill="var(--color-ink)" stroke="rgb(255 255 255 / 0.25)" />
          <circle r={bigP * 0.42} fill="url(#plate)" />
          <circle r={bigP * 0.36} fill="none" stroke="var(--color-red)" strokeOpacity="0.55" strokeDasharray="1 4" />
          {/* screws */}
          {[45, 135, 225, 315].map((a) => (
            <g key={a} transform={`rotate(${a}) translate(0 ${-bigP * 0.3})`}>
              <circle r="3.2" fill="var(--color-coal)" stroke="rgb(255 255 255 / 0.35)" strokeWidth="0.8" />
              <line x1="-2" y1="0" x2="2" y2="0" stroke="rgb(255 255 255 / 0.45)" strokeWidth="0.8" transform={`rotate(${a})`} />
            </g>
          ))}
          <g transform="translate(-16 -16) scale(0.8)" fill="none" strokeWidth={8}>
            <path stroke="var(--color-white)" d="M32 4H14A10 10 0 0 0 4 14V26A10 10 0 0 0 14 36H32" />
            <path stroke="var(--color-red)" d="M15 20H38" />
          </g>
        </g>

        {/* jewels on the frame */}
        {[
          [92, 118],
          [520, 420],
          [470, 96],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <circle r="7" fill="var(--color-coal)" stroke="rgb(255 255 255 / 0.25)" />
            <circle r="3" fill="var(--color-sky)" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
