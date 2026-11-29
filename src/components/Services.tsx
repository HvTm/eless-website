"use client";

import { motion } from "motion/react";
import { ArrowLeft, Check, Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PHONES, SERVICES, sectionNo, whatsappLink, type Service } from "@/lib/site";
import { btn } from "@/lib/styles";
import { Reveal, SectionHeading, WhatsAppIcon, useSpotlight } from "./ui";

const layout: Record<string, string> = {
  web: "md:col-span-2 lg:col-span-4",
  mobile: "lg:col-span-2",
  systems: "lg:col-span-2",
  ecommerce: "lg:col-span-2",
  custom: "lg:col-span-2",
};

const no = (i: number) => String(i + 1).padStart(2, "0");

function CodeSnippet() {
  return (
    <pre
      dir="ltr"
      aria-hidden="true"
      className="hidden rounded-xl border border-white/[0.06] bg-ink/70 p-4 text-left font-mono text-[12px] leading-6 text-white/50 sm:block"
    >
      <span className="text-red">const</span> site = <span className="text-white">await</span> eless.build({"{"}
      {"\n"}  brand: <span className="text-white/80">&quot;yours&quot;</span>,
      {"\n"}  responsive: <span className="text-red">true</span>,
      {"\n"}  speed: <span className="text-white/80">&quot;instant&quot;</span>,
      {"\n"}{"}"});
    </pre>
  );
}

function ServiceCard({ s, index, onOpen }: { s: Service; index: number; onOpen: () => void }) {
  const onMove = useSpotlight();
  const Icon = s.icon;
  const featured = s.id === "web";
  const wide = false;

  return (
    <Reveal delay={(index % 3) * 0.08} className={`${layout[s.id]} h-full`}>
      <article
        onMouseMove={onMove}
        className={`spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-coal p-7 transition-colors duration-300 hover:border-red/40 sm:p-8 ${
          wide ? "lg:flex-row lg:items-center lg:justify-between lg:gap-10" : ""
        }`}
      >
        <span
          className="absolute inset-x-8 top-0 h-px bg-gradient-to-l from-transparent via-red/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
        <span className="num-display pointer-events-none absolute top-5 left-6 text-[4.5rem] sm:text-[5.5rem]" aria-hidden="true">
          {no(index)}
        </span>

        <div className={`${featured ? "grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end" : ""}`}>
          <div>
            <div className="mb-7 grid size-14 place-items-center rounded-2xl border border-white/10 bg-ink text-red transition duration-300 group-hover:border-red/50 group-hover:shadow-[0_0_30px_-4px_rgb(246_178_122/0.6)]">
              <Icon className="size-6" strokeWidth={1.6} />
            </div>
            <p dir="ltr" className="mb-2 text-right font-brand text-[11px] tracking-wider text-white/35">
              {s.en}
            </p>
            <h3 className={`font-display font-bold leading-snug ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
              {/* The whole card is clickable through this button's stretched hit area. */}
              <button
                type="button"
                onClick={onOpen}
                aria-haspopup="dialog"
                className="text-right after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-red"
              >
                {s.title}
              </button>
            </h3>
            <p className={`mt-3 leading-loose text-mute ${featured ? "max-w-md text-[17px]" : ""}`}>{s.text}</p>
          </div>
          {featured && <CodeSnippet />}
        </div>

        <span
          className={`pointer-events-none relative mt-7 inline-flex items-center gap-2 self-start text-sm font-semibold text-white/70 transition-colors group-hover:text-white ${
            wide ? "lg:mt-0 lg:self-center" : "mt-auto pt-7"
          }`}
          aria-hidden="true"
        >
          <span className="grid size-8 place-items-center rounded-full border border-white/15 transition group-hover:rotate-90 group-hover:border-red group-hover:bg-red group-hover:text-ink">
            <Plus className="size-4" />
          </span>
          اعرف التفاصيل
        </span>
      </article>
    </Reveal>
  );
}

function ServiceDialog({ s, index, onClose }: { s: Service | null; index: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (s && !d.open) {
      d.showModal();
      d.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    }
    if (!s && d.open) d.close();
  }, [s]);

  useEffect(() => {
    document.body.style.overflow = s ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [s]);

  const msg = s
    ? `مرحباً فريق ELESS،\nأرغب في طلب خدمة: ${s.title}.\nهل يمكننا التحدث عن تفاصيل مشروعي؟`
    : "";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="service-dialog-title"
      className="m-auto w-[min(100%-2rem,52rem)] max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-ink/80 backdrop:backdrop-blur-sm max-sm:mb-0 max-sm:w-full"
    >
      {s && (
        <motion.div
          key={s.id}
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-h-[88dvh] overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-coal shadow-[0_40px_120px_-30px_rgb(246_178_122/0.35)] max-sm:rounded-b-none"
        >
          <div className="pointer-events-none absolute -top-32 -left-24 size-72 rounded-full bg-red/20 blur-[100px]" aria-hidden="true" />

          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.06] bg-coal/90 p-6 backdrop-blur sm:p-8">
            <div className="flex items-start gap-4">
              <span className="num-display text-[3.5rem]" data-active="true" aria-hidden="true">
                {no(index)}
              </span>
              <div>
                <p dir="ltr" className="text-right font-brand text-[11px] tracking-wider text-white/40">
                  {s.en}
                </p>
                <h3 id="service-dialog-title" className="mt-1 font-display text-2xl leading-snug font-bold sm:text-3xl">
                  {s.title}
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              data-autofocus
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 text-white transition hover:border-red hover:bg-red hover:text-ink"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative space-y-8 p-6 sm:p-8">
            <p className="text-lg leading-loose text-white/85">{s.details}</p>

            <div className="relative rounded-2xl border border-red/25 bg-red/[0.06] p-5">
              <h4 className="text-sm font-medium text-red">ما المشكلة التي تحلها؟</h4>
              <p className="mt-2 leading-loose text-white/85">{s.problem}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
              <div className="rounded-2xl border border-white/[0.07] bg-ink/60 p-5">
                <h4 className="text-sm font-medium text-red">ما الذي تقدمه ELESS</h4>
                <ul className="mt-4 space-y-3">
                  {s.provides.map((t, i) => (
                    <motion.li
                      key={t}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.05 }}
                      className="flex gap-3 leading-relaxed"
                    >
                      <Check className="mt-1 size-4 shrink-0 text-red" aria-hidden="true" />
                      {t}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-red">لمن هذه الخدمة</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.audience.map((t) => (
                      <li key={t} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/80">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-red">أمثلة على الاستخدام</h4>
                  <ul className="mt-3 space-y-2">
                    {s.examples.map((t, i) => (
                      <li key={t} className="flex items-baseline gap-3 text-white/80">
                        <span className="section-index text-xs text-white/35">{no(i)}</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/[0.06] pt-6 sm:flex-row">
              <a
                href={whatsappLink(PHONES[0], msg)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn.primary} sm:flex-1`}
              >
                <WhatsAppIcon className="size-5" />
                اطلب الخدمة عبر واتساب
              </a>
              <a href="#contact" onClick={onClose} className={btn.ghost}>
                اطلب عرضاً عبر النموذج
                <ArrowLeft className="size-4" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}

export function Services() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index={sectionNo("services")}
            kicker="خدماتنا"
            title="كل ما تحتاجه أعمالك لتنمو رقمياً، تحت سقف واحد"
          />
          <Reveal>
            <p className="max-w-sm leading-loose text-mute">
              من الموقع الأول إلى نظام إدارة متكامل. اضغط على أي خدمة لتعرف ما نقدمه فيها ولمن تناسب.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.id} s={s} index={i} onOpen={() => setOpen(i)} />
          ))}
        </div>
      </div>

      <ServiceDialog s={open === null ? null : SERVICES[open]} index={open ?? 0} onClose={() => setOpen(null)} />
    </section>
  );
}
