"use client";

import { motion } from "motion/react";
import { ArrowLeft, LayoutGrid } from "lucide-react";
import { SITE } from "@/lib/site";
import { HeroVisual } from "./HeroVisual";
import { Wordmark } from "./ui";
import { btn } from "@/lib/styles";

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:min-h-[100svh] lg:pt-36 lg:pb-24">
      {/* backdrop */}
      <div
        className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_40%,#000_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-[-10%] h-[520px] w-[720px] rounded-full bg-red/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-8">
        <div>
          <h1>
            <span className="sr-only">ELESS — {SITE.mottoAr}</span>
            <span dir="ltr" className="flex justify-end text-white" aria-hidden="true">
              <Wordmark animate className="h-12 w-auto sm:h-16 lg:h-[4.5rem]" />
            </span>
          </h1>

          <motion.p
            {...rise(0.45)}
            dir="ltr"
            className="mt-6 text-right font-brand text-[13px] tracking-[0.18em] text-white/55 uppercase sm:text-sm"
          >
            <span className="text-red">Effort</span>less <span className="text-white/25">—</span> Less Effort, More Efficiency
          </motion.p>

          <motion.p
            {...rise(0.55)}
            aria-hidden="true"
            className="mt-5 font-display text-[2.4rem] leading-[1.3] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[4rem]"
          >
            أقل جهد،{" "}
            <span className="relative inline-block text-red">
              أعلى كفاءة.
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 1.1, ease }}
                className="absolute inset-x-0 -bottom-1 h-[5px] origin-right rounded-full bg-red/40"
                aria-hidden="true"
              />
            </span>
          </motion.p>

          <motion.p {...rise(0.65)} className="mt-7 max-w-xl text-lg leading-loose text-mute sm:text-xl">
            نساعد الشركات والمحلات والعلامات التجارية على تطوير أعمالها من خلال حلول رقمية متكاملة.
          </motion.p>

          <motion.div {...rise(0.75)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className={btn.primary}>
              ابدأ مشروعك
              <ArrowLeft className="size-4" />
            </a>
            <a href="#services" className={btn.ghost}>
              <LayoutGrid className="size-4" />
              اكتشف خدماتنا
            </a>
          </motion.div>

          <motion.ul
            {...rise(0.85)}
            className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/[0.06] pt-6 text-sm text-mute"
          >
            {["مواقع إلكترونية", "تطبيقات Android وiOS", "أنظمة إدارة", "متاجر إلكترونية"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-red" aria-hidden="true" />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
