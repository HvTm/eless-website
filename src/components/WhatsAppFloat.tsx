"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useState } from "react";
import { PHONES } from "@/lib/site";
import { PhoneDigits, WhatsAppIcon } from "./ui";

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-3 sm:bottom-7 sm:left-7">
      <AnimatePresence>
        {open && (
          <motion.div
            id="wa-menu"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-64 origin-bottom-left rounded-2xl border border-white/10 bg-coal/95 p-2 shadow-2xl backdrop-blur-xl"
          >
            <p className="px-3 pt-2 pb-3 text-sm text-mute">راسلنا على واتساب</p>
            {PHONES.map((p) => (
              <a
                key={p.display}
                href={p.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-white/[0.06]"
              >
                <span className="grid size-9 place-items-center rounded-full bg-[#25D366] text-ink">
                  <WhatsAppIcon className="size-5" />
                </span>
                <span>
                  <span className="block text-xs text-mute">{p.label}</span>
                  <PhoneDigits p={p} className="text-[15px]" />
                </span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="wa-menu"
        aria-label={open ? "إغلاق قائمة واتساب" : "تواصل عبر واتساب"}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 18 }}
        className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-ink shadow-[0_10px_30px_-6px_rgb(37_211_102/0.6)] transition hover:scale-105"
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]" aria-hidden="true" />}
        {open ? <X className="relative size-6" /> : <WhatsAppIcon className="relative size-7" />}
      </motion.button>
    </div>
  );
}
