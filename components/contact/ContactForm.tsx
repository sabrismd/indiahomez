"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Headset, Home, Loader2, MessageCircle, MessageSquare, PlusCircle, Send } from "lucide-react";
import { z } from "zod";
import { SITE } from "@/lib/site";
import { deliverEnquiry, whatsappEnquiryLink } from "@/lib/submitEnquiry";
import { cn } from "@/lib/utils";

const TYPES = [
  { value: "enquire", label: "Property Enquiry", icon: Home },
  { value: "listing", label: "Add a Listing", icon: PlusCircle },
  { value: "advisor", label: "Talk to an Advisor", icon: Headset },
  { value: "other", label: "Other", icon: MessageSquare },
] as const;

type EnquiryType = (typeof TYPES)[number]["value"];

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z.string().regex(/^[+]?[\d\s-]{8,16}$/, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  type: z.string(),
  message: z.string().min(10, "Tell us a little more (at least 10 characters)"),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const inputCls =
  "w-full border-b-2 border-line bg-transparent py-2.5 text-[15px] font-medium text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-orange";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState<EnquiryType>("enquire");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [deliveredVia, setDeliveredVia] = useState<"email" | "local" | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ name, phone, email, type, message });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSending(true);
    const via = await deliverEnquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      type,
      message: message.trim(),
      source: "contact",
    });
    setDeliveredVia(via);
    setSending(false);
    setSent(true);
  };

  const reset = () => {
    setSent(false);
    setDeliveredVia(null);
    setName(""); setPhone(""); setEmail(""); setMessage(""); setType("enquire"); setErrors({});
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center py-8 text-center"
        role="status"
      >
        <motion.svg width="84" height="84" viewBox="0 0 84 84" fill="none" aria-hidden>
          <motion.circle
            cx="42" cy="42" r="38"
            stroke="#FE6601" strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
          <motion.path
            d="M27 43.5 L38 54 L58 32"
            stroke="#001C66" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.55, ease: "easeOut" }}
          />
        </motion.svg>
        <h3 className="mt-6 font-serif text-[26px] font-semibold text-ink">Message sent successfully</h3>
        <p className="mt-2 max-w-[380px] text-[14px] leading-relaxed text-muted">
          Thank you, {name.trim().split(" ")[0] || "friend"}. Our team will get back to you within
          24 hours. Need us sooner?{" "}
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="font-bold text-navy underline decoration-orange decoration-2 underline-offset-4">
            WhatsApp us
          </a>
          .
        </p>
        {deliveredVia === "local" && (
          <a
            href={whatsappEnquiryLink({ name, phone, message })}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent mt-6"
          >
            <MessageCircle size={16} /> Send via WhatsApp to confirm
          </a>
        )}
        <button onClick={reset} className="btn btn-outline mt-6 !px-6 !py-3 !text-[13px]">
          Send another message
        </button>
      </motion.div>
    );
  }

  const err = (key: keyof Errors) =>
    errors[key] ? <p className="mt-1.5 text-[12px] font-semibold text-red-600">{errors[key]}</p> : null;

  return (
    <form onSubmit={submit} noValidate>
      <div className="mb-7">
        <span className="field-label">I&apos;m here to</span>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Enquiry type">
          {TYPES.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={type === value}
              onClick={() => setType(value)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition",
                type === value
                  ? "border-navy bg-navy text-white shadow-sm"
                  : "border-line bg-white text-body hover:border-navy hover:text-navy"
              )}
            >
              <Icon size={15} className={type === value ? "text-orange" : "text-muted"} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="cf-name">Full Name *</label>
          <input id="cf-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" />
          {err("name")}
        </div>
        <div>
          <label className="field-label" htmlFor="cf-phone">Phone *</label>
          <input id="cf-phone" className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 ..." type="tel" autoComplete="tel" />
          {err("phone")}
        </div>
      </div>

      <div className="mt-6">
        <label className="field-label" htmlFor="cf-email">Email *</label>
        <input id="cf-email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" type="email" autoComplete="email" />
        {err("email")}
      </div>

      <div className="mt-6">
        <label className="field-label" htmlFor="cf-message">Message *</label>
        <textarea
          id="cf-message"
          className={cn(inputCls, "min-h-[96px] resize-y")}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the property or how we can help you..."
        />
        {err("message")}
      </div>

      <button type="submit" disabled={sending} className="btn btn-accent btn-lg mt-8 w-full disabled:opacity-70">
        {sending ? (
          <>
            <Loader2 size={17} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send Message <Send size={16} />
          </>
        )}
      </button>
      <p className="mt-4 text-center text-[12.5px] text-muted">
        By submitting, you agree to be contacted by IndiaHomez about your enquiry.
      </p>
      <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[12.5px] font-semibold text-muted">
        <Check size={13} className="text-orange" /> Prefer email?{" "}
        <a href={`mailto:${SITE.email}`} className="text-navy underline decoration-orange underline-offset-4">
          {SITE.email}
        </a>
      </p>
    </form>
  );
}
