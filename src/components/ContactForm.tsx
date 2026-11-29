"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { BUSINESS_TYPES, FORMSPREE_ENDPOINT, PHONES, SERVICES, whatsappLink } from "@/lib/site";
import { btn } from "@/lib/styles";
import { WhatsAppIcon, WhatsAppLinePicker } from "./ui";

type Values = { name: string; phone: string; business: string; service: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: "", phone: "", business: "", service: "", message: "" };
const REQUIRED = ["name", "phone", "service", "message"] as const;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "اكتب اسمك (حرفان على الأقل).";
  const digits = v.phone.replace(/[\s\-()]/g, "");
  if (!digits) e.phone = "أدخل رقم هاتفك لنتواصل معك.";
  else if (!/^(?:(?:\+|00)?964|0)7\d{9}$/.test(digits) && !/^\+?\d{8,15}$/.test(digits))
    e.phone = "أدخل رقم هاتف صحيح، مثل 07XXXXXXXXX.";
  if (!v.service) e.service = "اختر نوع الخدمة.";
  if (v.message.trim().length < 10) e.message = "صف مشروعك بإيجاز (10 أحرف على الأقل).";
  return e;
}

function whatsappText(v: Values) {
  return [
    "مرحباً فريق ELESS،",
    "أود مناقشة مشروع جديد معكم. هذه تفاصيل طلبي:",
    "",
    `• الاسم: ${v.name.trim()}`,
    `• رقم الهاتف: ${v.phone.trim()}`,
    `• طبيعة المشروع: ${v.business || "لم أحدد"}`,
    `• الخدمة المطلوبة: ${v.service}`,
    "",
    "وصف المشروع:",
    v.message.trim(),
  ].join("\n");
}

const field =
  "w-full rounded-lg border bg-ink/50 px-4 py-3.5 text-white placeholder:text-white/30 outline-none transition duration-200 hover:border-white/25 focus:border-red focus:bg-ink/70 focus:ring-4 focus:ring-red/10";

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1.5 text-sm text-[#FFA08F]"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [line, setLine] = useState(0);
  const [waOpened, setWaOpened] = useState(false);
  const errors = validate(values);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setWaOpened(false);
    setValues((v) => ({ ...v, [k]: e.target.value }));
  };
  const blur = (k: keyof Values) => () => setTouched((t) => ({ ...t, [k]: true }));
  const show = (k: keyof Values) => (touched[k] ? errors[k] : undefined);

  /** Mark every field touched; focus the first invalid one. Returns true when valid. */
  const check = () => {
    setTouched({ name: true, phone: true, service: true, message: true });
    const first = REQUIRED.find((k) => errors[k]);
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return false;
    }
    return true;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending || !check()) return;
    setSending(true);
    setSendError(false);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `طلب مشروع جديد من ${values.name.trim()}`,
          الاسم: values.name.trim(),
          الهاتف: values.phone.trim(),
          "طبيعة المشروع": values.business || "لم يحدد",
          الخدمة: values.service,
          "وصف المشروع": values.message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Formspree ${res.status}`);
      setSent(true);
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  };

  const sendViaWhatsApp = () => {
    if (!check()) return;
    window.open(whatsappLink(PHONES[line], whatsappText(values)), "_blank", "noopener,noreferrer");
    // We can't know whether the visitor pressed "send" in WhatsApp, so say exactly that.
    setWaOpened(true);
  };

  const ctrl = (k: keyof Values) => ({
    id: `${uid}-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    onBlur: blur(k),
    "aria-invalid": !!show(k),
    "aria-describedby": show(k) ? `${uid}-${k}-err` : undefined,
    className: `${field} ${show(k) ? "border-red/70" : "border-white/10"}`,
  });

  const err = (k: keyof Values) => <FieldError id={`${uid}-${k}-err`} message={show(k)} />;
  const label = (k: keyof Values, text: string, no: number, optional = false) => (
    <label htmlFor={`${uid}-${k}`} className="mb-2.5 flex items-center gap-2.5 text-sm font-medium text-white/85">
      <span className="section-index text-[11px] text-red/80" aria-hidden="true">
        {String(no).padStart(2, "0")}
      </span>
      {text}
      {optional && <span className="ms-auto text-xs font-normal text-white/35">اختياري</span>}
    </label>
  );

  if (sent) {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center py-12 text-center">
        <motion.span initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
          <CheckCircle2 className="size-14 text-red" strokeWidth={1.5} />
        </motion.span>
        <h3 className="mt-5 font-display text-2xl font-bold">وصلنا طلبك</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-mute">
          شكراً لتواصلك، سيتصل بك فريق ELESS في أقرب وقت. وإذا كان الأمر مستعجلاً راسلنا على واتساب.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={whatsappLink(PHONES[0])} target="_blank" rel="noopener noreferrer" className={btn.ghost}>
            مراسلتنا على واتساب
          </a>
          <button
            type="button"
            onClick={() => {
              setValues(EMPTY);
              setTouched({});
              setSent(false);
            }}
            className={btn.ghost}
          >
            إرسال طلب آخر
          </button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6" aria-label="نموذج طلب مشروع">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          {label("name", "الاسم الكامل", 1)}
          <input {...ctrl("name")} type="text" autoComplete="name" placeholder="مثال: أحمد علي" />
          {err("name")}
        </div>
        <div>
          {label("phone", "رقم الهاتف", 2)}
          <input
            {...ctrl("phone")}
            type="tel"
            inputMode="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder="07XX XXX XXXX"
            className={`${ctrl("phone").className} num text-right`}
          />
          {err("phone")}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          {label("business", "طبيعة المشروع", 3, true)}
          <div className="relative">
            <select {...ctrl("business")} className={`${ctrl("business").className} appearance-none pe-4 ps-10 ${values.business ? "" : "text-white/40"}`}>
              <option value="">اختر طبيعة مشروعك</option>
              {BUSINESS_TYPES.map((b) => (
                <option key={b} value={b} className="bg-coal text-white">
                  {b}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-mute" aria-hidden="true" />
          </div>
        </div>
        <div>
          {label("service", "الخدمة المطلوبة", 4)}
          <div className="relative">
            <select {...ctrl("service")} className={`${ctrl("service").className} appearance-none pe-4 ps-10 ${values.service ? "" : "text-white/40"}`}>
              <option value="" disabled>
                اختر الخدمة
              </option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.title} className="bg-coal text-white">
                  {s.title}
                </option>
              ))}
              <option value="أخرى" className="bg-coal text-white">
                أخرى
              </option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-mute" aria-hidden="true" />
          </div>
          {err("service")}
        </div>
      </div>

      <div>
        {label("message", "وصف المشروع", 5)}
        <textarea
          {...ctrl("message")}
          rows={5}
          placeholder="أخبرنا عن فكرتك، وأهدافك، والموعد المتوقع للإطلاق…"
          className={`${ctrl("message").className} resize-y`}
        />
        {err("message")}
      </div>

      {/* Option 1: delivered to our inbox, confirmed by Formspree */}
      <div className="space-y-3 border-t border-white/10 pt-6">
        <button
          type="submit"
          disabled={sending}
          aria-busy={sending}
          className={`${btn.primary} w-full disabled:cursor-wait disabled:opacity-70`}
        >
          {sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4 -scale-x-100" />}
          {sending ? "جارٍ الإرسال…" : "إرسال الطلب"}
        </button>
        {sendError ? (
          <p role="alert" className="text-sm text-[#FFA08F]">
            تعذّر إرسال الطلب. تأكد من اتصالك بالإنترنت وحاول مرة أخرى، أو أرسله عبر واتساب من الأسفل.
          </p>
        ) : (
          <p className="text-sm text-white/40">يصل طلبك إلى فريقنا مباشرة، وسنتواصل معك على رقم هاتفك.</p>
        )}
      </div>

      {/* Option 2: WhatsApp — prepared message, the visitor presses send */}
      <div className="relative rounded-xl border border-white/10 bg-ink/40 p-4 sm:p-5">
        <p className="mb-4 flex items-center gap-3 text-sm text-mute">
          <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
          أو أرسله عبر واتساب
          <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
        </p>
        <WhatsAppLinePicker phones={PHONES} value={line} onChange={setLine} name={`${uid}-line`} />
        <button
          type="button"
          onClick={sendViaWhatsApp}
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366]/10 px-6 font-display font-semibold text-[#3ee07f] transition hover:bg-[#25D366] hover:text-ink"
        >
          <WhatsAppIcon className="size-5" />
          تجهيز الرسالة في واتساب
        </button>
        <p role="status" aria-live="polite" className="mt-3 text-xs leading-relaxed text-white/45">
          {waOpened
            ? "فتحنا واتساب برسالة جاهزة. لم تُرسل بعد: اضغط «إرسال» في واتساب لتصلنا."
            : "سيفتح واتساب برسالة منسقة تتضمن كل التفاصيل أعلاه."}
        </p>
      </div>
    </form>
  );
}
