import { Phone } from "lucide-react";
import { NAV_LINKS, PHONES, SERVICES, SITE } from "@/lib/site";
import { CopyIconButton, Logo, PhoneDigits, WhatsAppIcon } from "./ui";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-coal/50">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          <div>
            <a href="#home" aria-label="ELESS — العودة للأعلى">
              <Logo />
            </a>
            <p dir="ltr" className="mt-5 text-right font-brand text-[11px] tracking-[0.16em] text-white/45 uppercase">
              {SITE.motto}
            </p>
            <p className="mt-2 font-display font-bold text-white">{SITE.mottoAr}</p>
            <p className="mt-3 max-w-xs leading-loose text-mute">{SITE.tagline}</p>
          </div>

          <nav aria-label="روابط الموقع">
            <h3 className="font-display font-bold">روابط سريعة</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-mute transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display font-bold">خدماتنا</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="text-mute transition-colors hover:text-white">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold">تواصل معنا</h3>
            <ul className="mt-5 space-y-4">
              {PHONES.map((p) => (
                <li key={p.display}>
                  <p className="mb-1.5 text-xs text-white/40">{p.label}</p>
                  <div className="flex flex-wrap items-center gap-2">
                  <a href={p.tel} className="me-1 text-[15px] text-white transition-colors hover:text-white/75">
                    <PhoneDigits p={p} />
                  </a>
                  <a
                    href={p.tel}
                    aria-label={`اتصال بالرقم ${p.display}`}
                    className="grid size-9 place-items-center rounded-full border border-white/10 text-mute transition hover:border-red hover:text-white"
                  >
                    <Phone className="size-3.5" />
                  </a>
                  <a
                    href={p.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`مراسلة ${p.display} على واتساب`}
                    className="grid size-9 place-items-center rounded-full border border-white/10 text-mute transition hover:border-[#25D366] hover:text-[#25D366]"
                  >
                    <WhatsAppIcon className="size-3.5" />
                  </a>
                  <CopyIconButton text={p.display} label={`الرقم ${p.display}`} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-sm text-white/40 sm:flex-row">
          <p dir="ltr">© <span className="num">2026</span> ELESS. All Rights Reserved.</p>
          <p>{SITE.slogan}</p>
        </div>
      </div>

      {/* oversized wordmark */}
      <div className="pointer-events-none overflow-hidden" aria-hidden="true">
        <p
          dir="ltr"
          className="-mb-[0.22em] text-center font-brand text-[22vw] leading-none font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.06)]"
        >
          ELESS
        </p>
      </div>
    </footer>
  );
}
