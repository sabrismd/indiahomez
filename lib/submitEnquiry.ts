import { SITE } from "@/lib/site";

export type EnquiryPayload = {
  name: string;
  phone: string;
  email: string;
  type?: string;
  message: string;
  source: "contact" | "visit";
  property?: string;
};

/**
 * Delivers a form submission to the IndiaHomez inbox — free, no backend.
 *
 * Channels, in order:
 *  1. Web3Forms (preferred) — set NEXT_PUBLIC_WEB3FORMS_KEY to the free
 *     access key for sales.indiahomez@gmail.com (get one at web3forms.com;
 *     submissions also appear in the Web3Forms dashboard).
 *  2. FormSubmit.co AJAX — kept as a secondary attempt (free, but its
 *     domain frequently fails to resolve, so it often falls through).
 *  3. Local backup + prefilled WhatsApp message in the UI — nothing is
 *     ever lost, the visitor can confirm instantly on WhatsApp.
 */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

async function postJson(url: string, body: unknown, timeoutMs = 10000): Promise<boolean> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function deliverEnquiry(payload: EnquiryPayload): Promise<"email" | "local"> {
  const key = payload.source === "visit" ? "ihz_visits" : "ihz_enquiries";
  try {
    const raw = localStorage.getItem(key);
    const list = raw ? JSON.parse(raw) : [];
    list.push({ ...payload, at: Date.now() });
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    /* storage unavailable — network channels below still apply */
  }

  const subject = `IndiaHomez ${payload.source === "visit" ? "Site Visit" : "Enquiry"} — ${payload.name}`;

  // 1) Web3Forms (reliable, dashboard-backed)
  if (WEB3FORMS_KEY) {
    const ok = await postJson("https://api.web3forms.com/submit", {
      access_key: WEB3FORMS_KEY,
      name: payload.name,
      phone: payload.phone,
      email: payload.email || SITE.email,
      enquiry_type: payload.type ?? (payload.source === "visit" ? "Site Visit" : "General"),
      property: payload.property ?? "-",
      message: payload.message,
      subject,
      botcheck: "",
    });
    if (ok) return "email";
  }

  // 2) FormSubmit.co (secondary — domain often unreachable, falls through fast)
  const okFormsubmit = await postJson(`https://formsubmit.co/ajax/${SITE.email}`, {
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
    enquiry_type: payload.type ?? (payload.source === "visit" ? "Site Visit" : "General"),
    property: payload.property ?? "-",
    message: payload.message,
    _subject: subject,
    _template: "table",
  });
  if (okFormsubmit) return "email";

  // 3) Local backup only — UI offers prefilled WhatsApp confirmation
  return "local";
}

export function whatsappEnquiryLink(payload: Pick<EnquiryPayload, "name" | "phone" | "message" | "property">): string {
  const text = `Hello IndiaHomez, I'm ${payload.name}. ${payload.property ? `Regarding: ${payload.property}. ` : ""}${payload.message} (Phone: ${payload.phone})`;
  return `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}
