"use client";

import { AnimatePresence, motion, type HTMLMotionProps } from "motion/react";
import { Check, Copy } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { Phone } from "@/lib/site";

/* ---------- Brand mark ---------- */

// "Effortless E": the E's middle arm detaches into a red minus sign that
// glides ahead — E − (minus) = effort-less. Source files: public/brand/effortless/.
const E_SPINE = "M32 4H14A10 10 0 0 0 4 14V26A10 10 0 0 0 14 36H32";
const E_MINUS = "M15 20H38";
const L_PATH = "M4 0V26A10 10 0 0 0 14 36H30";
const S_PATH = "M33 4H13A8 8 0 0 0 13 20H21A8 8 0 0 1 21 36H1";
const RED = "#F6B27A";
const INK = "#4A0D14";
const LIGHT = "#FFF3EA";

type MarkTone = "dark" | "red" | "bare";

/** Standalone symbol. "dark"/"red" sit on a rounded tile; "bare" uses currentColor. */
export function LogoMark({ className = "size-8", tone = "dark" }: { className?: string; tone?: MarkTone }) {
  const tile = tone === "dark" ? INK : tone === "red" ? RED : null;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {tile && <rect width="64" height="64" rx="15" fill={tile} />}
      <g fill="none" strokeWidth={8} transform="translate(13 12)">
        {/* On the pink tile the E is navy and the minus light; elsewhere the E is light and the minus pink. */}
        <path stroke={tone === "bare" ? "currentColor" : tone === "red" ? INK : LIGHT} d={E_SPINE} />
        <path stroke={tone === "red" ? LIGHT : RED} d={E_MINUS} />
      </g>
    </svg>
  );
}

/** Custom ELESS lettering: letters use currentColor, the first E's minus stays red. */
export function Wordmark({ className = "h-[22px] w-auto", animate = false }: { className?: string; animate?: boolean }) {
  // On first load the letters draw themselves, then the red minus glides in from the right.
  const draw = (i: number) =>
    animate
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 0.9, delay: 0.1 + i * 0.09, ease: [0.65, 0, 0.35, 1] as const },
        }
      : {};
  return (
    <svg viewBox="-4 -4 224 48" className={className} fill="none" strokeWidth={8} aria-hidden="true">
      <g stroke="currentColor">
        <motion.path {...draw(0)} d={E_SPINE} />
        <motion.path {...draw(1)} transform="translate(50 0)" d={L_PATH} />
        <motion.path {...draw(2)} transform="translate(90 0)" d={E_SPINE} />
        <motion.path {...draw(2)} transform="translate(90 0)" d="M15 20H30" />
        <motion.path {...draw(3)} transform="translate(136 0)" d={S_PATH} />
        <motion.path {...draw(4)} transform="translate(182 0)" d={S_PATH} />
      </g>
      <motion.path
        stroke={RED}
        d={E_MINUS}
        {...(animate
          ? {
              initial: { x: 40, opacity: 0 },
              animate: { x: 0, opacity: 1 },
              transition: { duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] as const },
            }
          : {})}
      />
    </svg>
  );
}

export function Logo({ className = "", animate = false }: { className?: string; animate?: boolean }) {
  return (
    <span dir="ltr" className={`inline-flex items-center text-white ${className}`}>
      <Wordmark className="h-[22px] w-auto" animate={animate} />
      <span className="sr-only">ELESS</span>
    </span>
  );
}

/* ---------- WhatsApp glyph (not in lucide) ---------- */

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01Zm-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

/* ---------- Entrance reveal ---------- */

export function Reveal({
  children,
  delay = 0,
  className,
  ...rest
}: { children: ReactNode; delay?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  delay = 0,
  ...rest
}: { children: ReactNode; delay?: number } & HTMLMotionProps<"li">) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.li>
  );
}

/* ---------- Section heading ---------- */

export function SectionHeading({
  kicker,
  index,
  title,
  text,
  align = "start",
}: {
  kicker: string;
  /** Two-digit section number, e.g. "01". */
  index?: string;
  title: ReactNode;
  text?: string;
  align?: "start" | "center";
}) {
  const center = align === "center";
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p
        className={`mb-4 flex items-center gap-3 text-sm font-medium text-red ${center ? "justify-center" : ""}`}
      >
        {index && (
          <span className="section-index flex items-baseline gap-1.5 text-base text-sky" aria-hidden="true">
            {index}
            <span className="text-white/25">/</span>
          </span>
        )}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-8 origin-right bg-red"
          aria-hidden="true"
        />
        {kicker}
      </p>
      <h2 className="font-display text-3xl leading-[1.35] font-bold text-balance sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {text && <p className="mt-5 text-lg leading-loose text-mute">{text}</p>}
    </Reveal>
  );
}

/* ---------- Pointer-following red light ---------- */

export function useSpotlight() {
  return useCallback((e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }, []);
}


/* ---------- Copy to clipboard ---------- */

export function useCopy(timeout = 2000) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Older browsers / insecure origins: fall back to a hidden textarea.
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        if (!ok) return false;
      }
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), timeout);
      return true;
    },
    [timeout],
  );
  return { copied, copy };
}

/* ---------- Phone number presentation ---------- */

/** "0772 769 9473" with the operator prefix in red. */
export function PhoneDigits({ p, className = "" }: { p: Phone; className?: string }) {
  const [prefix, ...rest] = p.grouped.split(" ");
  return (
    <span className={`num ${className}`}>
      <span className="text-red">{prefix}</span> {rest.join(" ")}
    </span>
  );
}

/** Let the visitor choose which line receives their WhatsApp message. */
export function WhatsAppLinePicker({
  phones,
  value,
  onChange,
  name,
}: {
  phones: Phone[];
  value: number;
  onChange: (i: number) => void;
  name: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-white/85">أرسل إلى الرقم</legend>
      <div className="grid grid-cols-2 gap-2">
        {phones.map((p, i) => {
          const on = value === i;
          return (
            <label
              key={p.display}
              className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-red ${
                on ? "border-red/60 bg-red/10" : "border-white/10 hover:border-white/25"
              }`}
            >
              <input
                type="radio"
                name={name}
                checked={on}
                onChange={() => onChange(i)}
                className="sr-only"
              />
              <span
                className={`grid size-4 shrink-0 place-items-center rounded-full border ${on ? "border-red" : "border-white/30"}`}
                aria-hidden="true"
              >
                {on && <span className="size-2 rounded-full bg-red" />}
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-mute">{p.label}</span>
                <PhoneDigits p={p} className="text-sm text-white" />
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Icon-only copy button with a small "تم النسخ" bubble for tight spaces (footer). */
export function CopyIconButton({ text, label }: { text: string; label: string }) {
  const { copied, copy } = useCopy();
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={() => copy(text)}
        aria-label={copied ? `تم نسخ ${label}` : `نسخ ${label}`}
        className={`grid size-9 place-items-center rounded-full border transition ${
          copied ? "border-red bg-red/15 text-red" : "border-white/10 text-mute hover:border-white/40 hover:text-white"
        }`}
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </button>
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-white px-2 py-1 text-[11px] font-semibold whitespace-nowrap text-ink"
          >
            تم النسخ
          </motion.span>
        )}
      </AnimatePresence>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `تم نسخ ${label}` : ""}
      </span>
    </span>
  );
}
