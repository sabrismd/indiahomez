"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, SendHorizontal, Sparkles, X } from "lucide-react";
import { PROPERTIES, priceNum, type Property } from "@/lib/properties";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type Msg = {
  role: "user" | "bot";
  text: string;
  props?: Property[];
  cta?: { label: string; href: string };
};

const EASE = [0.16, 1, 0.3, 1] as const;

const CHIPS = [
  "2 BHK flats in Chennai under ₹1 Cr",
  "Plots in Coimbatore",
  "Calculate EMI for ₹75 Lac",
  "Book a site visit",
  "Contact details",
];

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Parse an amount like "₹1.5 Cr" / "75 lac" / "90,00,000" → Crore-equivalents. */
function parseAmountCr(text: string): number | null {
  const cr = text.match(/([\d.]+)\s*(?:cr|crore)\b/i);
  if (cr) return parseFloat(cr[1]);
  const lac = text.match(/([\d.]+)\s*(?:lac|lakh)\b/i);
  if (lac) return parseFloat(lac[1]) / 100;
  const plain = text.replace(/,/g, "").match(/([\d]+(?:\.\d+)?)/);
  if (plain) {
    const v = parseFloat(plain[1]);
    if (v >= 100000) return v / 1e7;
    if (v >= 10000) return v / 1e7;
  }
  return null;
}

function emi(amountCr: number, years: number, rate = 8.5): number {
  const principal = amountCr * 1e7;
  const r = rate / 1200;
  const n = years * 12;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

function searchProperties(text: string): Property[] {
  const t = text.toLowerCase();
  let list = PROPERTIES.slice();
  if (t.includes("coimbatore")) list = list.filter((p) => p.city === "Coimbatore");
  else if (t.includes("chennai")) list = list.filter((p) => p.city === "Chennai");
  if (/(flat|apartment)/.test(t)) list = list.filter((p) => p.type === "Apartments");
  if (/(plot|land)/.test(t)) list = list.filter((p) => p.type === "Plots");
  if (t.includes("villa")) list = list.filter((p) => p.type === "Villas");
  const bhk = t.match(/([1-4])\s*bhk/);
  if (bhk) {
    const num = +bhk[1];
    list = list.filter((p) => {
      const m = p.bhk.match(/(\d)/);
      return m && +m[1] === num;
    });
  }
  const budgetText = t.match(/(?:under|below|within|less than|up to|budget(?: of)?)[^0-9]*([\d.,]+\s*(?:cr|crore|lac|lakh)?)/i);
  if (budgetText) {
    const max = parseAmountCr(budgetText[1]);
    if (max !== null) list = list.filter((p) => priceNum(p.price) <= max);
  }
  const luxury = /(luxury|premium|best|featured)/.test(t);
  if (luxury) list = list.sort((a, b) => Number(b.featured) - Number(a.featured));
  return list.slice(0, 3);
}

function brain(raw: string): Msg {
  const text = raw.trim();
  const t = text.toLowerCase();

  if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(t)) {
    return {
      role: "bot",
      text: `Hello! I'm the IndiaHomez assistant. I can find homes for you, estimate an EMI, or connect you with ${SITE.owner}. What are you looking for today?`,
    };
  }

  if (/(emi|loan|finance|interest)/.test(t)) {
    const amount = parseAmountCr(text) ?? 0.8;
    const yearsMatch = t.match(/(\d+)\s*(?:year|yr)s?/);
    const years = yearsMatch ? Math.min(30, Math.max(5, +yearsMatch[1])) : 20;
    const monthly = emi(amount, years);
    return {
      role: "bot",
      text: `For a loan of ${inr(amount * 1e7)} over ${years} years at 8.5% p.a., your EMI works out to about ${inr(monthly)}/month. Total interest ≈ ${inr(monthly * years * 12 - amount * 1e7)}. Tell me a different amount or tenure to recalculate — e.g. "EMI for 1.2 Cr, 15 years".`,
    };
  }

  if (/(book|visit|schedule|site visit|see the|tour)/.test(t)) {
    return {
      role: "bot",
      text: "You can book a site visit right from any property page — pick a date and a time slot and our advisor confirms on call. Tell me a property name or city, and I'll pull matching options first.",
      cta: { label: "Browse Properties", href: "/properties" },
    };
  }

  if (/(contact|phone|call|whatsapp|email|address|office|reach|number)/.test(t)) {
    return {
      role: "bot",
      text: `Reach us at ${SITE.phone} (call or WhatsApp), ${SITE.email}, or visit us at ${SITE.addressLines.join(" ")} — LM: ${SITE.landmark}. We're happy to help, ${SITE.owner} personally oversees every enquiry.`,
      cta: { label: "Open Contact Page", href: "/contact" },
    };
  }

  if (/(partner|agent|builder|business|sell my|list my|b2b)/.test(t)) {
    return {
      role: "bot",
      text: "Builders, agents and sellers can join the IndiaHomez partner platform — verified listings, lead management and a business dashboard. Partner accounts are open now ahead of the full launch.",
      cta: { label: "Explore For Business", href: "/partner" },
    };
  }

  const found = searchProperties(text);
  const wantsSearch = /(bhk|flat|apartment|plot|villa|chennai|coimbatore|cr|lac|under|budget|home|house)/.test(t);
  if (wantsSearch) {
    if (found.length) {
      return {
        role: "bot",
        text: `Here's what matches "${text}" — tap any home for photos, a 360° walkthrough and floor options.`,
        props: found,
      };
    }
    return {
      role: "bot",
      text: `No exact matches for "${text}" in the current listings. Try widening the budget or city — or tell me your budget and I'll find the closest matches.`,
      cta: { label: "View All Properties", href: "/properties" },
    };
  }

  if (/(thank|thanks|great|awesome)/.test(t)) {
    return { role: "bot", text: "Anytime! If you'd like, I can shortlist homes by budget, calculate an EMI, or book you a visit." };
  }

  return {
    role: "bot",
    text: `I can help you find verified homes in Chennai & Coimbatore, estimate EMIs, book a site visit, or connect you with ${SITE.owner} at ${SITE.phone}. Try: "2 BHK in Chennai under ₹1 Cr" or "EMI for 80 Lac".`,
  };
}

const WELCOME: Msg = {
  role: "bot",
  text: `Welcome to IndiaHomez! I can search verified homes, estimate your EMI, and book site visits. What are you looking for?`,
};

export default function Concierge() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    const reply = brain(text);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, reply]);
      setTyping(false);
    }, 650);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed bottom-24 right-4 z-[215] flex h-[min(580px,calc(100dvh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl sm:right-5"
            aria-label="IndiaHomez AI concierge"
          >
            <header className="flex items-center gap-3 bg-[linear-gradient(115deg,var(--color-navy),var(--color-navy-600))] px-5 py-4 text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${SITE.basePath}/images/logo-mark.png`} alt="" className="h-9 w-auto brightness-0 invert" />
              <div className="min-w-0 flex-1">
                <b className="block text-[14.5px] leading-tight">IndiaHomez Assistant</b>
                <span className="flex items-center gap-1.5 text-[11px] text-white/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online — replies instantly
                </span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close assistant" className="rounded-full p-1.5 transition hover:bg-white/15">
                <X size={18} />
              </button>
            </header>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-soft/60 p-4" role="log" aria-live="polite">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={cn("max-w-[88%]", m.role === "user" ? "ml-auto" : "mr-auto")}
                >
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed",
                      m.role === "user"
                        ? "rounded-br-md bg-navy text-white"
                        : "rounded-bl-md border border-line bg-white text-body"
                    )}
                  >
                    {m.text}
                  </div>

                  {m.props && (
                    <div className="mt-2 grid gap-2">
                      {m.props.map((p) => (
                        <Link
                          key={p.id}
                          href={`/properties/${p.id}`}
                          onClick={() => setOpen(false)}
                          className="group flex items-center gap-3 rounded-xl border border-line bg-white p-2.5 pr-4 transition hover:border-navy hover:shadow-sm"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.img} alt="" className="h-12 w-16 shrink-0 rounded-lg object-cover" loading="lazy" />
                          <span className="min-w-0 flex-1">
                            <b className="block truncate text-[13px] text-ink group-hover:text-navy">{p.title}</b>
                            <span className="block truncate text-[11.5px] text-muted">{p.location} · {p.bhk}</span>
                          </span>
                          <span className="text-right">
                            <b className="block font-serif text-[14px] text-navy">{p.price}</b>
                            <span className="flex items-center gap-0.5 text-[10.5px] font-bold text-orange">View <ArrowRight size={11} /></span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {m.cta && (
                    <Link
                      href={m.cta.href}
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-orange px-4 py-2 text-[12px] font-bold text-white transition hover:bg-orange-600"
                    >
                      {m.cta.label} <ArrowRight size={13} />
                    </Link>
                  )}
                </motion.div>
              ))}

              {typing && (
                <div className="mr-auto flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-line bg-white px-4 py-3" aria-label="Assistant is typing">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full bg-muted"
                      animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-line p-3.5">
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                {CHIPS.map((c) => (
                  <button
                    key={c}
                    onClick={() => send(c)}
                    className="rounded-full border border-line bg-white px-3 py-1.5 text-[11.5px] font-semibold text-navy transition hover:border-navy hover:bg-navy-050"
                  >
                    {c}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about homes, budgets, EMI…"
                  aria-label="Message the assistant"
                  className="min-w-0 flex-1 rounded-full border border-line bg-soft px-4 py-2.5 text-[13.5px] text-ink outline-none transition focus:border-navy focus:bg-white"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-white transition hover:bg-orange-600"
                >
                  <SendHorizontal size={16} />
                </button>
              </form>
              <p className="mt-2 text-center text-[10.5px] text-muted">
                Assistant searches live listings · Wider AI search arrives with the partner platform
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close assistant" : "Open IndiaHomez assistant"}
        aria-expanded={open}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-5 right-4 z-[214] flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-[13.5px] font-bold text-white shadow-xl transition-colors hover:bg-navy-600 sm:right-5"
      >
        {open ? <X size={17} /> : <Sparkles size={17} className="text-orange" />}
        {open ? "Close" : "Ask AI"}
        {!open && <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5"><span className="absolute inset-0 rounded-full bg-orange [animation:pulse-ring_2s_ease-out_infinite]" /><span className="absolute inset-0 rounded-full bg-orange" /></span>}
      </motion.button>
    </>
  );
}
