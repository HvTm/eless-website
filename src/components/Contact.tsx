import { sectionNo } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { Reveal, RevealItem, SectionHeading } from "./ui";

/* What happens after a visitor sends the form — a real sequence, so it's numbered. */
const NEXT_STEPS = [
  { title: "نستلم طلبك", text: "يصل طلبك إلى فريق ELESS مباشرة." },
  { title: "نتواصل معك", text: "نتصل بك على رقم هاتفك لفهم فكرتك واحتياجاتك." },
  { title: "نرسل لك تصوراً", text: "تصلك رؤية أولية للحل المناسب وخطوات التنفيذ." },
];

const ticks =
  "bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.16)_0_1px,transparent_1px_7px)]";

function Corner({ className }: { className: string }) {
  return <span className={`pointer-events-none absolute size-4 border-red ${className}`} aria-hidden="true" />;
}

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              index={sectionNo("contact")}
              kicker="تواصل معنا"
              title="كل مشروع عظيم يبدأ بمحادثة."
              text="أخبرنا عن فكرتك، وسنساعدك في تحديد الحل التقني المناسب."
            />

            <Reveal delay={0.1}>
              <p className="section-index mt-12 text-[11px] text-white/45">AFTER YOU SEND</p>
            </Reveal>
            <ol className="relative mt-5 space-y-7">
              <span className="absolute top-2 right-[0.9rem] bottom-2 w-px bg-gradient-to-b from-red/70 via-white/15 to-transparent" aria-hidden="true" />
              {NEXT_STEPS.map((s, i) => (
                <RevealItem key={s.title} delay={0.12 + i * 0.08} className="relative flex gap-5">
                  <span className="relative grid size-[1.85rem] shrink-0 place-items-center rounded-full border border-red/60 bg-ink">
                    <span className="num text-[11px] font-semibold text-red">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <div className="pt-0.5">
                    <h3 className="font-display text-lg font-bold">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-mute">{s.text}</p>
                  </div>
                </RevealItem>
              ))}
            </ol>
          </div>

          <Reveal delay={0.15}>
            <div className="relative rounded-2xl border border-white/10 bg-coal/70">
              <Corner className="-top-px -right-px rounded-tr-2xl border-t-2 border-r-2" />
              <Corner className="-top-px -left-px rounded-tl-2xl border-t-2 border-l-2" />
              <Corner className="-right-px -bottom-px rounded-br-2xl border-r-2 border-b-2" />
              <Corner className="-bottom-px -left-px rounded-bl-2xl border-b-2 border-l-2" />
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl" aria-hidden="true">
                <div className="absolute -top-40 -left-32 size-80 rounded-full bg-red/12 blur-[110px]" />
                <div className="grid-lines absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_45%)]" />
              </div>

              {/* header strip */}
              <div className="relative flex items-center gap-4 border-b border-white/10 px-6 py-3.5 sm:px-10">
                <p className="section-index text-[11px] text-white/55">PROJECT REQUEST</p>
                <span className={`h-1.5 flex-1 ${ticks}`} aria-hidden="true" />
                <span className="size-1.5 rounded-full bg-sky shadow-[0_0_8px_rgb(25_211_255/0.8)]" aria-hidden="true" />
              </div>

              <div className="relative p-6 sm:p-10">
                <h3 className="font-display text-2xl font-bold sm:text-[1.7rem]">اطلب عرضاً لمشروعك</h3>
                <p className="mt-2 mb-9 text-mute">أرسل طلبك إلينا مباشرة، أو جهّزه كرسالة واتساب وأرسلها بنفسك.</p>
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
