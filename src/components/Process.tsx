"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, Check, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PROCESS } from "@/lib/site";
import { Reveal } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;
const no = (i: number) => String(i + 1).padStart(2, "0");
const AUTO_MS = 6000;

/** Methodology: horizontal connected timeline on desktop, vertical on mobile. */
export function Process() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const playing = auto && inView && !reduce;

  // Walk through the stages while the section is visible, until the visitor takes over.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % PROCESS.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [playing, active]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const stage = PROCESS[active];
  const fill = active / (PROCESS.length - 1);

  return (
    <div ref={ref} className="mt-20">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-index text-xs text-red">METHODOLOGY</p>
          <h3 className="mt-2 font-display text-2xl font-bold">كيف نعمل</h3>
        </div>
        <button
          type="button"
          onClick={() => setAuto((v) => !v)}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-mute transition hover:border-white/30 hover:text-white"
          aria-pressed={auto}
        >
          {auto ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {auto ? "إيقاف العرض التلقائي" : "تشغيل العرض التلقائي"}
        </button>
      </Reveal>

      {/* ---------- Desktop: horizontal ---------- */}
      <Reveal delay={0.1} className="mt-10 hidden lg:block">
        <div className="relative">
          <div className="absolute inset-x-[12.5%] top-[2.25rem] h-px bg-white/10" aria-hidden="true">
            <motion.div
              className="h-full origin-right bg-red shadow-[0_0_12px_rgb(246_178_122/0.8)]"
              initial={false}
              animate={{ scaleX: fill }}
              transition={{ duration: 0.8, ease }}
            />
          </div>

          <div role="tablist" aria-label="مراحل العمل" className="relative grid grid-cols-4">
            {PROCESS.map((p, i) => {
              const on = i === active;
              const done = i < active;
              const Icon = p.icon;
              return (
                <button
                  key={p.en}
                  role="tab"
                  id={`proc-tab-${i}`}
                  aria-selected={on}
                  aria-controls="proc-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => pick(i)}
                  onKeyDown={(e) => {
                    // RTL: ArrowLeft moves forward.
                    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                      e.preventDefault();
                      const n = (active + (e.key === "ArrowLeft" ? 1 : -1) + PROCESS.length) % PROCESS.length;
                      pick(n);
                      document.getElementById(`proc-tab-${n}`)?.focus();
                    }
                  }}
                  className="group flex flex-col items-center px-3 text-center focus-visible:outline-none"
                >
                  <span
                    className={`relative grid size-[4.5rem] place-items-center rounded-full border transition-all duration-500 group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-red ${
                      on
                        ? "border-red bg-red text-ink shadow-[0_0_40px_-6px_rgb(246_178_122/0.8)]"
                        : done
                          ? "border-red/60 bg-ink text-red"
                          : "border-white/12 bg-ink text-white/50 group-hover:border-white/35 group-hover:text-white"
                    }`}
                  >
                    {on && playing && (
                      <svg className="absolute -inset-1.5 size-[calc(100%+0.75rem)] -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                        <motion.circle
                          key={`ring-${active}`}
                          cx="50"
                          cy="50"
                          r="48"
                          fill="none"
                          stroke="rgb(246 178 122 / 0.6)"
                          strokeWidth="1.5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                        />
                      </svg>
                    )}
                    {done ? <Check className="size-6" /> : <Icon className="size-6" strokeWidth={1.6} />}
                  </span>
                  <span
                    className={`num mt-5 text-5xl leading-none font-light transition-colors duration-500 ${
                      on || done ? "text-red" : "text-red/30 group-hover:text-red/60"
                    }`}
                  >
                    {no(i)}
                  </span>
                  <span className="section-index mt-2 text-xs text-white/40">{p.en}</span>
                  <span className={`mt-1.5 font-display text-lg font-bold transition-colors ${on ? "text-white" : "text-white/60"}`}>
                    {p.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="proc-panel"
          role="tabpanel"
          aria-labelledby={`proc-tab-${active}`}
          className="relative mt-10 overflow-hidden rounded-3xl border border-white/[0.07] bg-coal"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease }}
              className="grid grid-cols-[auto_1fr_1fr] items-center gap-10 p-10"
            >
              <span className="num text-[7.5rem] leading-[0.85] font-light tracking-tighter text-red" aria-hidden="true">
                {no(active)}
              </span>
              <div>
                <p dir="ltr" className="section-index text-right text-xs text-white/40">
                  {stage.en}
                </p>
                <h4 className="mt-2 font-display text-2xl font-bold">{stage.title}</h4>
                <p className="mt-3 leading-loose text-mute">{stage.text}</p>
              </div>
              <div>
                <ul className="space-y-3">
                  {stage.points.map((t) => (
                    <li key={t} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-ink/60 px-4 py-3">
                      <span className="size-1.5 rounded-full bg-red" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
                {active < PROCESS.length - 1 && (
                  <button
                    type="button"
                    onClick={() => pick(active + 1)}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
                  >
                    المرحلة التالية: {PROCESS[active + 1].title}
                    <ArrowLeft className="size-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>

      {/* ---------- Mobile / tablet: vertical ---------- */}
      <ol className="relative mt-10 lg:hidden">
        <span className="absolute top-7 right-7 bottom-7 w-px bg-white/10" aria-hidden="true">
          <motion.span
            className="block w-full origin-top bg-red"
            style={{ height: "100%" }}
            initial={false}
            animate={{ scaleY: fill }}
            transition={{ duration: 0.8, ease }}
          />
        </span>
        {PROCESS.map((p, i) => {
          const on = i === active;
          const done = i < active;
          const Icon = p.icon;
          return (
            <li key={p.en} className="relative pb-4 last:pb-0">
              <button
                type="button"
                onClick={() => pick(i)}
                aria-expanded={on}
                aria-controls={`proc-m-${i}`}
                className="flex w-full items-center gap-4 text-right"
              >
                <span
                  className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                    on
                      ? "border-red bg-red text-ink shadow-[0_0_30px_-6px_rgb(246_178_122/0.8)]"
                      : done
                        ? "border-red/60 bg-ink text-red"
                        : "border-white/12 bg-ink text-white/50"
                  }`}
                >
                  {done ? <Check className="size-5" /> : <Icon className="size-5" strokeWidth={1.6} />}
                </span>
                <span>
                  <span className="flex items-baseline gap-2.5">
                    <span className={`num text-2xl leading-none font-light ${on || done ? "text-red" : "text-red/35"}`}>{no(i)}</span>
                    <span className="section-index text-[11px] text-white/40">{p.en}</span>
                  </span>
                  <span className={`mt-0.5 block font-display text-lg font-bold ${on ? "text-white" : "text-white/65"}`}>
                    {p.title}
                  </span>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`proc-m-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="overflow-hidden pe-0 ps-0"
                  >
                    <div className="me-0 mt-3 mr-[4.5rem] rounded-2xl border border-white/[0.07] bg-coal p-5">
                      <p className="leading-loose text-mute">{p.text}</p>
                      <ul className="mt-4 space-y-2">
                        {p.points.map((t) => (
                          <li key={t} className="flex items-center gap-2.5 text-[15px]">
                            <span className="size-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
