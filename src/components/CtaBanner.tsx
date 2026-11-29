import { ArrowLeft } from "lucide-react";
import { PHONES } from "@/lib/site";
import { LogoMark, PhoneDigits, Reveal } from "./ui";
import { btn } from "@/lib/styles";

export function CtaBanner() {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="cta-title">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/[0.08] bg-coal px-6 py-20 text-center sm:px-12 sm:py-28">
          <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-red/35 blur-[120px]" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-red to-transparent" aria-hidden="true" />

          <div className="relative">
            <LogoMark tone="red" className="mx-auto mb-8 size-12 shadow-[0_0_50px_rgb(246_178_122/0.6)] rounded-xl" />
            <h2 id="cta-title" className="font-display text-3xl leading-[1.35] font-extrabold text-balance sm:text-5xl lg:text-6xl">
              ابدأ معنا بأول موقع لمشروعك.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-loose text-mute sm:text-xl">
              نرافقك في كل مرحلة من مراحل تطورك، ونصمم ونطور الحلول التقنية المناسبة لنمو أعمالك.
            </p>
            <a href="#contact" className={`${btn.primary} mt-10 px-6! py-4! text-base whitespace-nowrap sm:px-8! sm:text-lg`}>
              ابدأ مشروعك الآن
              <ArrowLeft className="size-5" />
            </a>
            <p className="mt-6 text-sm text-mute">
              أو تواصل معنا على{" "}
              <a href={PHONES[0].tel} className="text-white transition-colors hover:text-red">
                <PhoneDigits p={PHONES[0]} />
              </a>
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
