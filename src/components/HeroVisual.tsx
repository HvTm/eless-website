"use client";

import { motion } from "motion/react";
import { Cloud, Database, ShieldCheck } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const appear = (delay: number, y = 24) => ({
  initial: { opacity: 0, y, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.9, delay, ease },
});

/** Connected systems: a website, an app and a dashboard joined by live data lines. */
export function HeroVisual() {
  return (
    <div
      dir="ltr"
      className="relative mx-auto aspect-[10/9] w-full max-w-[600px] select-none"
      aria-hidden="true"
    >
      {/* red core glow */}
      <div className="absolute top-1/2 left-1/2 size-[70%] -translate-1/2 rounded-full bg-red/25 blur-[90px]" />

      {/* connection lines (viewBox matches container ratio) */}
      <svg viewBox="0 0 600 540" className="absolute inset-0 size-full" fill="none">
        <defs>
          <linearGradient id="wire" x1="0" x2="1">
            <stop offset="0" stopColor="#E50920" stopOpacity="0" />
            <stop offset=".5" stopColor="#E50920" />
            <stop offset="1" stopColor="#E50920" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[
          "M150 380 C 150 300, 230 300, 260 250",
          "M450 400 C 450 320, 380 310, 350 250",
          "M300 120 C 300 70, 420 40, 500 70",
          "M300 120 C 300 70, 170 40, 95 80",
          "M200 450 C 260 470, 340 470, 400 450",
        ].map((d, i) => (
          <g key={d}>
            <motion.path
              d={d}
              stroke="rgb(255 255 255 / 0.12)"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.6 + i * 0.12, ease }}
            />
            <path
              d={d}
              stroke="url(#wire)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="14 106"
              className="animate-dash"
              style={{ animationDelay: `${i * -0.7}s` }}
            />
          </g>
        ))}
      </svg>

      {/* Browser window */}
      <motion.div
        {...appear(0.15)}
        className="absolute top-[16%] left-1/2 w-[62%] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-coal/90 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] backdrop-blur"
      >
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-2.5">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-red" />
          <span className="mx-auto h-4 w-1/2 rounded-full bg-white/[0.06]" />
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="h-2 w-12 rounded-full bg-white/40" />
            <span className="flex gap-1.5">
              <span className="h-1.5 w-6 rounded-full bg-white/15" />
              <span className="h-1.5 w-6 rounded-full bg-white/15" />
              <span className="h-1.5 w-6 rounded-full bg-white/15" />
            </span>
          </div>
          <div className="grid grid-cols-5 gap-3 pt-2">
            <div className="col-span-3 space-y-2">
              <span className="block h-3 w-full rounded bg-white/80" />
              <span className="block h-3 w-4/5 rounded bg-white/80" />
              <span className="block h-1.5 w-full rounded bg-white/15" />
              <span className="block h-1.5 w-3/4 rounded bg-white/15" />
              <span className="mt-2 block h-5 w-16 rounded-full bg-red" />
            </div>
            <div className="col-span-2 rounded-lg bg-gradient-to-br from-red/70 to-red-deep/40" />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-10 rounded-md border border-white/[0.06] bg-white/[0.03]" />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Phone */}
      <motion.div
        {...appear(0.45, 40)}
        className="absolute bottom-[4%] left-[6%] w-[27%]"
      >
        <div className="animate-float rounded-[1.6rem] border border-white/15 bg-ink p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]">
          <div className="overflow-hidden rounded-[1.25rem] bg-coal">
            <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-white/10" />
            <div className="space-y-2 p-2.5">
              <span className="block h-2 w-1/2 rounded bg-white/70" />
              <div className="rounded-lg bg-red p-2">
                <span className="block h-1.5 w-1/2 rounded bg-white/80" />
                <span className="mt-1.5 block h-3 w-3/4 rounded bg-white" />
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-1.5 rounded-md bg-white/[0.04] p-1.5">
                  <span className="size-4 shrink-0 rounded bg-white/15" />
                  <span className="h-1.5 flex-1 rounded bg-white/15" />
                </div>
              ))}
              <div className="flex justify-around pt-1">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={`size-1.5 rounded-full ${i === 0 ? "bg-red" : "bg-white/20"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Dashboard card */}
      <motion.div
        {...appear(0.6, 40)}
        className="absolute right-[3%] bottom-[8%] w-[36%] rounded-2xl border border-white/10 bg-coal/90 p-3.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur"
      >
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-12 rounded bg-white/30" />
          <span className="rounded-full bg-red/15 px-1.5 py-0.5 num text-[9px] font-semibold text-red">+38%</span>
        </div>
        <div className="num mt-1.5 text-lg font-semibold text-white">24.8K</div>
        <div className="mt-2 flex h-14 items-end gap-1.5">
          {[40, 62, 48, 75, 58, 88, 100].map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.8, delay: 1.1 + i * 0.07, ease }}
              className={`flex-1 rounded-sm ${i === 6 ? "bg-red" : "bg-white/15"}`}
            />
          ))}
        </div>
      </motion.div>

      {/* system nodes */}
      {[
        { Icon: Cloud, cls: "top-[8%] right-[10%]", d: 0.9 },
        { Icon: Database, cls: "top-[9%] left-[9%]", d: 1 },
        { Icon: ShieldCheck, cls: "bottom-[10%] left-1/2 -translate-x-1/2", d: 1.1 },
      ].map(({ Icon, cls, d }) => (
        <motion.div
          key={cls}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: d, ease }}
          className={`absolute ${cls} grid size-11 place-items-center rounded-xl border border-white/10 bg-coal text-white shadow-[0_0_0_6px_rgb(229_9_32/0.06)]`}
        >
          <Icon className="size-5 text-red" strokeWidth={1.75} />
        </motion.div>
      ))}
    </div>
  );
}
