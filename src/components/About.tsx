import { Eye } from "lucide-react";
import { SITE, sectionNo } from "@/lib/site";
import { Process } from "./Process";
import { LogoMark, Reveal, SectionHeading } from "./ui";

export function About() {
  return (
    <section id="about" className="relative border-y border-white/[0.05] bg-coal/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading index={sectionNo("about")} kicker="تعرّف علينا" title="من نحن؟" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-[2.1] text-white/85">
                نحن فريق تقني متخصص في تقديم المشاريع الرقمية والحلول التقنية، نساعد المحلات
                والشركات والعلامات التجارية على بناء حضور رقمي قوي من خلال المواقع والتطبيقات
                والأنظمة المتكاملة.
              </p>
              <p className="mt-4 text-lg leading-[2.1] text-white/85">
                هدفنا تحويل احتياجات مشروعك إلى حلول تقنية عملية تساعدك على التطور والنمو.
              </p>
              <p className="mt-6 border-r-2 border-red pr-4 font-display text-lg leading-loose font-semibold text-white">
                {SITE.promise}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="self-end">
            <figure className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink p-8 sm:p-10">
              <div
                className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-red/20 blur-[80px]"
                aria-hidden="true"
              />
              <LogoMark tone="bare" className="pointer-events-none absolute -bottom-10 -left-10 size-44 text-white opacity-[0.06]" />
              <figcaption className="relative mb-5 flex items-center gap-3 text-sm font-medium text-red">
                <Eye className="size-5" strokeWidth={1.75} />
                رؤيتنا
              </figcaption>
              <blockquote className="relative">
                <p className="font-display text-2xl leading-[1.6] font-bold sm:text-[1.75rem]">
                  نبدأ مع مشروعك خطوة بخطوة، ونحوّل أفكارك إلى واقع رقمي متكامل.
                </p>
                <p className="mt-5 leading-loose text-mute">
                  نطمح لأن نكون شريكك التقني في نمو واستقرار مشروعك، من خلال تقديم جميع احتياجاتك
                  الرقمية في مكان واحد، بحلول آمنة وعملية قابلة للتطور.
                </p>
              </blockquote>
            </figure>
          </Reveal>
        </div>

        <Process />
      </div>
    </section>
  );
}
