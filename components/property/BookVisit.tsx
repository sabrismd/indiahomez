"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, MessageCircle, X } from "lucide-react";
import { useToast } from "@astryxdesign/core/Toast";
import { deliverEnquiry, whatsappEnquiryLink } from "@/lib/submitEnquiry";
import { cn } from "@/lib/utils";

const SLOTS = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "5:30 PM"];
const EASE = [0.16, 1, 0.3, 1] as const;

export default function BookVisit({ propertyTitle, propertyId }: { propertyTitle: string; propertyId: number }) {
  const showToast = useToast();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(() => {
    const d = new Date(Date.now() + 86400000);
    return d.toISOString().slice(0, 10);
  });
  const [slot, setSlot] = useState(SLOTS[0]);
  const [error, setError] = useState("");

  const today = new Date().toISOString().slice(0, 10);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[+]?[\d\s-]{8,16}$/.test(phone)) return setError("Enter a valid phone number.");
    if (!date) return setError("Pick a visit date.");
    setError("");
    const via = await deliverEnquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: "",
      source: "visit",
      property: propertyTitle,
      message: `Site visit on ${date} at ${slot}`,
    });
    showToast({
      body:
        via === "email"
          ? `Visit booked for ${propertyTitle} on ${date} at ${slot}. Our advisor will call you to confirm.`
          : `Request noted for ${propertyTitle} on ${date} at ${slot}. Tap WhatsApp below to confirm instantly.`,
      type: "info",
    });
    setOpen(false);
    setName("");
    setPhone("");
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-accent w-full">
        <CalendarCheck size={16} /> Book a Visit
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[220] flex items-end justify-center bg-ink/50 p-4 backdrop-blur-sm sm:items-center"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`Book a visit to ${propertyTitle}`}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="w-full max-w-[480px] rounded-2xl bg-white p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-1 flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-[24px] font-semibold">Book a visit</h3>
                  <p className="text-[13.5px] text-muted">{propertyTitle}</p>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-1.5 text-muted transition hover:bg-soft hover:text-navy">
                  <X size={19} />
                </button>
              </div>

              <form onSubmit={submit} className="mt-5 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="bv-name">Your Name *</label>
                    <input id="bv-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" autoComplete="name" />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="bv-phone">Phone *</label>
                    <input id="bv-phone" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 ..." type="tel" autoComplete="tel" />
                  </div>
                </div>
                <div>
                  <label className="field-label" htmlFor="bv-date">Preferred Date *</label>
                  <input id="bv-date" className="input" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div>
                  <span className="field-label">Preferred Time</span>
                  <div className="flex flex-wrap gap-2">
                    {SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-[13px] font-semibold transition",
                          slot === s ? "border-navy bg-navy text-white" : "border-line bg-white text-body hover:border-navy hover:text-navy"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                {error && <p className="text-[13px] font-semibold text-red-600">{error}</p>}
                <button type="submit" className="btn btn-accent w-full">
                  <CalendarCheck size={16} /> Confirm Visit Request
                </button>
                <a
                  href={whatsappEnquiryLink({
                    name: name.trim() || "there",
                    phone: phone.trim() || "-",
                    property: propertyTitle,
                    message: `I booked a site visit on ${date} at ${slot}.`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 text-center text-[12.5px] font-bold text-navy underline decoration-orange decoration-2 underline-offset-4"
                >
                  <MessageCircle size={14} /> or confirm instantly on WhatsApp
                </a>
                <p className="text-center text-[11.5px] text-muted">
                  Preview booking — our team confirms your visit on call.
                </p>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
