"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Pencil, RotateCcw, Sparkles } from "lucide-react";
import { useId, useRef, useState } from "react";
import {
  BUSINESS_TYPES,
  FINDER_GOALS,
  FINDER_SOLUTIONS,
  PHONES,
  sectionNo,
  whatsappLink,
} from "@/lib/site";
import { btn } from "@/lib/styles";
import { Reveal, SectionHeading, WhatsAppIcon, WhatsAppLinePicker } from "./ui";

type Answers = { type: string | null; solutions: string[]; goals: string[] };
const EMPTY: Answers = { type: null, solutions: [], goals: [] };

const STEPS = [
  { key: "type", q: "ما طبيعة مشروعك؟", hint: "اختر خياراً واحداً.", options: BUSINESS_TYPES, multi: false },
  { key: "solutions", q: "ما الحل الذي تبحث عنه؟", hint: "يمكنك اختيار أكثر من حل.", options: FINDER_SOLUTIONS, multi: true },
  { key: "goals", q: "ما الذي تريد تحقيقه؟", hint: "يمكنك اختيار أكثر من هدف.", options: FINDER_GOALS, multi: true },
] as const;

const [WEBSITE, APP, SYSTEM, STORE, INTEGRATED, UNSURE] = FINDER_SOLUTIONS;
const [MORE_CUSTOMERS, ORGANIZE, EXPERIENCE, DIGITAL, MANY_GOALS] = FINDER_GOALS;
const SHOP = BUSINESS_TYPES[0];
const CONSULT_TITLE = "جلسة استشارة لتحديد الحل";

const SOLUTION_COPY: Record<string, { title: string; text: string }> = {
  [WEBSITE]: {
    title: "موقع إلكتروني احترافي",
    text: "موقع متجاوب يعرّف بنشاطك، ويظهر في نتائج البحث، ويستقبل طلبات العملاء ويوصلهم إليك على واتساب.",
  },
  [APP]: {
    title: "تطبيق هاتف لنظامي Android وiOS",
    text: "تطبيق يبقيك على هاتف عميلك، مع إشعارات وطلبات وتجربة سريعة تعيده إليك باستمرار.",
  },
  [SYSTEM]: {
    title: "نظام إدارة أعمال مخصص",
    text: "نظام واحد ينظم المبيعات والمخزون والموظفين والتقارير، مبني على طريقة عملك أنت.",
  },
  [STORE]: {
    title: "متجر إلكتروني متكامل",
    text: "متجر يعرض منتجاتك بأناقة، مع سلة مشتريات وإدارة للطلبات والمخزون والتوصيل.",
  },
  [INTEGRATED]: {
    title: "منظومة رقمية متكاملة",
    text: "حضور رقمي مترابط: موقع أو متجر لعملائك، ونظام إدارة لفريقك، يعملان معاً من مكان واحد.",
  },
};

const GOAL_TO_SOLUTION: Record<string, string> = {
  [MORE_CUSTOMERS]: WEBSITE,
  [ORGANIZE]: SYSTEM,
  [EXPERIENCE]: APP,
  [DIGITAL]: INTEGRATED,
  [MANY_GOALS]: INTEGRATED,
};

/** Turn the visitor's answers into one primary recommendation plus complements. */
function recommend(a: Answers) {
  let picks = a.solutions.filter((s) => s !== UNSURE);
  const unsure = a.solutions.includes(UNSURE) || picks.length === 0;

  if (picks.length === 0) {
    picks = [...new Set(a.goals.map((g) => GOAL_TO_SOLUTION[g]).filter(Boolean))];
    // A shop that wants more customers usually needs a store, not just a site.
    if (a.type === SHOP && picks[0] === WEBSITE) picks[0] = STORE;
  }

  const integrated =
    picks.includes(INTEGRATED) || picks.length >= 3 || a.goals.includes(MANY_GOALS);

  if (picks.length === 0) {
    return {
      title: CONSULT_TITLE,
      text: "نتحدث معك عن مشروعك وطريقة عمله، ثم نقترح عليك الحل الأنسب وخطوات البدء بوضوح.",
      extras: [] as string[],
      consult: true,
    };
  }

  const primary = integrated ? INTEGRATED : picks[0];
  const extras = picks
    .filter((p) => p !== primary && p !== INTEGRATED)
    .map((p) => SOLUTION_COPY[p].title);
  return { ...SOLUTION_COPY[primary], extras, consult: unsure };
}

const list = (xs: string[]) => (xs.length ? xs.join("، ") : "لم أحدد");

function buildMessage(a: Answers, rec: ReturnType<typeof recommend>) {
  return [
    "مرحباً فريق ELESS،",
    "استخدمت أداة «اكتشف الحل الرقمي المناسب لمشروعك» على موقعكم، وهذه إجاباتي:",
    "",
    `• طبيعة المشروع: ${a.type ?? "لم أحدد"}`,
    `• الحل المطلوب: ${list(a.solutions)}`,
    `• الأهداف: ${list(a.goals)}`,
    "",
    `الحل المقترح: ${rec.title}${rec.extras.length ? ` (مع ${rec.extras.join("، ")})` : ""}`,
    "",
    "أرغب في مناقشة مشروعي معكم ومعرفة الخطوات التالية.",
  ].join("\n");
}

const ease = [0.22, 1, 0.36, 1] as const;

export function ProjectFinder() {
  const uid = useId();
  const [step, setStep] = useState(0); // 0..2 questions, 3 result
  const [dir, setDir] = useState(1);
  const [a, setA] = useState<Answers>(EMPTY);
  const [line, setLine] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const go = (to: number) => {
    setDir(to > step ? 1 : -1);
    setStep(to);
  };

  // After the outgoing step has animated away, move focus to the new heading
  // so keyboard and screen-reader users land on the next question.
  const focusPanel = () =>
    setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-focus]")?.focus({ preventScroll: true }), 0);

  const toggle = (key: "type" | "solutions" | "goals", value: string) =>
    setA((prev) => {
      if (key === "type") return { ...prev, type: prev.type === value ? null : value };
      const cur = prev[key];
      return { ...prev, [key]: cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value] };
    });

  const isOn = (key: "type" | "solutions" | "goals", v: string) =>
    key === "type" ? a.type === v : a[key].includes(v);

  const answered = (i: number) => {
    const k = STEPS[i].key;
    return k === "type" ? !!a.type : a[k].length > 0;
  };

  const rec = recommend(a);
  const progress = Math.min(step, 3) / 3;

  return (
    <section id="finder" className="relative overflow-hidden border-y border-white/[0.05] bg-coal/30 py-24 sm:py-32">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              index={sectionNo("finder")}
              kicker="ELESS PROJECT FINDER"
              title="اكتشف الحل الرقمي المناسب لمشروعك."
              text="ثلاثة أسئلة سريعة تساعدك على تحديد ما يحتاجه مشروعك. لا نطلب اسمك أو رقمك، ويمكنك تخطي أي سؤال."
            />
            <Reveal delay={0.15}>
              <ol className="mt-10 hidden space-y-1 lg:block" aria-label="مراحل الأداة">
                {[...STEPS.map((s) => s.q), "النتيجة المقترحة"].map((label, i) => {
                  const state = i === step ? "now" : i < step ? "done" : "next";
                  return (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={() => go(i)}
                        aria-current={state === "now" ? "step" : undefined}
                        className={`flex w-full items-center gap-4 rounded-xl px-3 py-3 text-right transition ${
                          state === "now" ? "bg-white/[0.04] text-white" : "text-mute hover:text-white"
                        }`}
                      >
                        <span
                          className={`section-index grid size-9 shrink-0 place-items-center rounded-full border text-sm transition ${
                            state === "now"
                              ? "border-red bg-red text-white"
                              : state === "done"
                                ? "border-red/50 text-red"
                                : "border-white/15 text-white/40"
                          }`}
                        >
                          {state === "done" && i < 3 && answered(i) ? <Check className="size-4" /> : String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[15px]">{label}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink/80 shadow-[0_40px_120px_-40px_rgb(229_9_32/0.25)] backdrop-blur">
              {/* progress */}
              <div className="border-b border-white/[0.06] px-6 pt-6 pb-5 sm:px-8">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-mute">{step < 3 ? "السؤال" : "النتيجة"}</span>
                  <span className="num text-white" aria-live="polite">
                    {step < 3 ? (
                      <>
                        <span className="text-red">{String(step + 1).padStart(2, "0")}</span>
                        <span className="text-white/30"> / 03</span>
                      </>
                    ) : (
                      <span className="text-red">100%</span>
                    )}
                  </span>
                </div>
                <div
                  className="mt-3 grid grid-cols-3 gap-1.5"
                  role="progressbar"
                  aria-label="تقدّم الأداة"
                  aria-valuemin={0}
                  aria-valuemax={3}
                  aria-valuenow={Math.min(step, 3)}
                >
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1 overflow-hidden rounded-full bg-white/[0.08]">
                      <motion.span
                        className="block h-full origin-right rounded-full bg-red"
                        initial={false}
                        animate={{ scaleX: progress * 3 > i ? Math.min(1, progress * 3 - i) : step === i ? 0.35 : 0 }}
                        transition={{ duration: 0.6, ease }}
                      />
                    </span>
                  ))}
                </div>
              </div>

              <div ref={panelRef} className="relative min-h-[460px] px-6 py-8 sm:px-8">
                <AnimatePresence mode="wait" custom={dir} initial={false} onExitComplete={focusPanel}>
                  {step < 3 ? (
                    <motion.div
                      key={step}
                      custom={dir}
                      initial={{ opacity: 0, x: dir * -40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: dir * 40 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <h3 data-focus tabIndex={-1} id={`${uid}-q`} className="font-display text-2xl font-bold outline-none sm:text-[1.7rem]">
                        {STEPS[step].q}
                      </h3>
                      <p className="mt-2 text-sm text-mute">{STEPS[step].hint}</p>

                      <div
                        role={STEPS[step].multi ? "group" : "radiogroup"}
                        aria-labelledby={`${uid}-q`}
                        className="mt-7 grid gap-2.5 sm:grid-cols-2"
                      >
                        {STEPS[step].options.map((opt, i) => {
                          const key = STEPS[step].key;
                          const on = isOn(key, opt);
                          const multi = STEPS[step].multi;
                          return (
                            <motion.button
                              key={opt}
                              type="button"
                              role={multi ? "checkbox" : "radio"}
                              aria-checked={on}
                              onClick={() => toggle(key, opt)}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.04 * i, duration: 0.35, ease }}
                              whileTap={{ scale: 0.98 }}
                              className={`group flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-3.5 text-right transition-colors ${
                                on
                                  ? "border-red bg-red/[0.12] text-white"
                                  : "border-white/10 bg-white/[0.02] text-white/85 hover:border-white/25 hover:bg-white/[0.04]"
                              }`}
                            >
                              <span
                                className={`grid size-5 shrink-0 place-items-center border transition ${multi ? "rounded-md" : "rounded-full"} ${
                                  on ? "border-red bg-red" : "border-white/25 group-hover:border-white/50"
                                }`}
                                aria-hidden="true"
                              >
                                {on && <Check className="size-3.5 text-white" strokeWidth={3} />}
                              </span>
                              <span className="text-[15px] leading-snug">{opt}</span>
                            </motion.button>
                          );
                        })}
                      </div>

                      <div className="mt-9 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => go(step - 1)}
                          disabled={step === 0}
                          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-mute transition hover:text-white disabled:pointer-events-none disabled:opacity-0"
                        >
                          <ArrowRight className="size-4" />
                          السابق
                        </button>
                        <button
                          type="button"
                          onClick={() => go(step + 1)}
                          className={`${answered(step) ? btn.primary : btn.ghost} px-5! py-3! whitespace-nowrap`}
                        >
                          {answered(step) ? (step === 2 ? "اعرض النتيجة" : "التالي") : "تخطَّ هذا السؤال"}
                          <ArrowLeft className="size-4" />
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.45, ease }}
                    >
                      <p className="flex items-center gap-2 text-sm font-medium text-red">
                        <Sparkles className="size-4" aria-hidden="true" />
                        الحل المقترح لمشروعك
                      </p>
                      <h3 data-focus tabIndex={-1} className="mt-3 font-display text-2xl leading-snug font-bold outline-none sm:text-3xl">
                        {rec.title}
                      </h3>
                      <p className="mt-3 leading-loose text-mute">{rec.text}</p>
                      {rec.extras.length > 0 && (
                        <p className="mt-3 text-sm text-white/80">
                          ويمكن أن يكمّله: <span className="text-white">{rec.extras.join("، ")}</span>
                        </p>
                      )}
                      {rec.consult && rec.title !== CONSULT_TITLE && (
                        <p className="mt-3 text-sm text-mute">
                          وبما أنك طلبت استشارة تقنية، سنبدأ معك بجلسة نوضح فيها الخيارات قبل أي التزام.
                        </p>
                      )}

                      <dl className="mt-7 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                        {[
                          { label: "طبيعة المشروع", value: a.type ?? "لم تحدد", step: 0 },
                          { label: "الحل المطلوب", value: list(a.solutions).replace("لم أحدد", "لم تحدد"), step: 1 },
                          { label: "الأهداف", value: list(a.goals).replace("لم أحدد", "لم تحدد"), step: 2 },
                        ].map((row, i) => (
                          <div key={row.label} className="flex items-start gap-4 px-4 py-3.5">
                            <span className="section-index pt-0.5 text-xs text-white/35">{String(i + 1).padStart(2, "0")}</span>
                            <div className="min-w-0 flex-1">
                              <dt className="text-xs text-mute">{row.label}</dt>
                              <dd className="mt-0.5 text-[15px] text-white">{row.value}</dd>
                            </div>
                            <button
                              type="button"
                              onClick={() => go(row.step)}
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs text-mute transition hover:bg-white/[0.06] hover:text-white"
                              aria-label={`تعديل: ${row.label}`}
                            >
                              <Pencil className="size-3.5" />
                              تعديل
                            </button>
                          </div>
                        ))}
                      </dl>

                      <div className="mt-7">
                        <WhatsAppLinePicker phones={PHONES} value={line} onChange={setLine} name={`${uid}-line`} />
                      </div>

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <a
                          href={whatsappLink(PHONES[line], buildMessage(a, rec))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${btn.primary} sm:flex-1`}
                        >
                          <WhatsAppIcon className="size-5" />
                          ناقش مشروعك مع ELESS
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setA(EMPTY);
                            go(0);
                          }}
                          className={`${btn.ghost} py-3!`}
                        >
                          <RotateCcw className="size-4" />
                          ابدأ من جديد
                        </button>
                      </div>
                      <p className="mt-4 text-xs leading-relaxed text-white/40">
                        سيفتح واتساب برسالة جاهزة تتضمن إجاباتك. لن تصلنا الرسالة إلا بعد أن تضغط «إرسال» في واتساب.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
