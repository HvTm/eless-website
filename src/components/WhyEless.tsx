"use client";

import { WHY, sectionNo } from "@/lib/site";
import { Reveal, RevealItem, SectionHeading, useSpotlight } from "./ui";
import { btn } from "@/lib/styles";

export function WhyEless() {
  const onMove = useSpotlight();

  return (
    <section id="why" className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="pointer-events-none absolute top-1/3 -right-40 size-[480px] rounded-full bg-red/[0.08] blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            index={sectionNo("why")}
            kicker="لماذا ELESS"
            title={
              <>
                لماذا تختار <span dir="ltr" className="font-brand tracking-wide">ELESS</span>؟
              </>
            }
            text="نجمع بين التصميم المتقن والهندسة البرمجية المتينة لنقدّم حلولاً تبدو رائعة وتعمل بكفاءة، اليوم وغداً."
          />
          <Reveal delay={0.2} className="mt-9">
            <a href="#contact" className={btn.primary}>
              ابدأ مشروعك معنا
            </a>
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {WHY.map(({ title, text, icon: Icon }, i) => (
            <RevealItem
              key={title}
              delay={(i % 2) * 0.08}
              onMouseMove={onMove}
              className="spotlight group flex h-full gap-4 rounded-2xl border border-white/[0.07] bg-coal/70 p-6 transition-colors hover:border-red/35"
            >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red/10 text-red transition group-hover:bg-red group-hover:text-white">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg leading-snug font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-mute">{text}</p>
                </div>
            </RevealItem>
          ))}
        </ul>
      </div>
    </section>
  );
}
