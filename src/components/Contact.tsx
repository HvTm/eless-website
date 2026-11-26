import { PHONES, sectionNo } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { PhoneCard, Reveal, RevealItem, SectionHeading } from "./ui";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              index={sectionNo("contact")}
              kicker="تواصل معنا"
              title="كل مشروع عظيم يبدأ بمحادثة."
              text="أخبرنا عن فكرتك، وسنساعدك في تحديد الحل التقني المناسب."
            />

            <ul className="mt-10 space-y-4">
              {PHONES.map((p, i) => (
                <RevealItem key={p.display} delay={0.1 + i * 0.08}>
                  <PhoneCard p={p} index={i} />
                </RevealItem>
              ))}
            </ul>
          </div>

          <Reveal delay={0.15}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/[0.08] bg-coal p-6 sm:p-10">
              <div className="pointer-events-none absolute -top-32 -left-32 size-72 rounded-full bg-red/15 blur-[90px]" aria-hidden="true" />
              <div className="relative">
                <h3 className="font-display text-2xl font-bold">اطلب عرضاً لمشروعك</h3>
                <p className="mt-2 mb-8 text-mute">
                  أرسل طلبك إلينا مباشرة، أو جهّزه كرسالة واتساب وأرسلها بنفسك.
                </p>
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
