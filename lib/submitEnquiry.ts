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
 * Primary channel: FormSubmit.co AJAX endpoint, which emails submissions
 * to SITE.email. First-ever submission triggers a one-time activation
 * email to that inbox — click "Activate Form" once and it works forever.
 *
 * Fallback: the enquiry is always kept in localStorage on the visitor's
 * device and the UI offers a prefilled WhatsApp message, so nothing is
 * lost before activation (or if the network fails).
 */
export async function deliverEnquiry(payload: EnquiryPayload): Promise<"email" | "local"> {
  const key = payload.source === "visit" ? "ihz_visits" : "ihz_enquiries";
  try {
    const raw = localStorage.getItem(key);
    const list = raw ? JSON.parse(raw) : [];
    list.push({ ...payload, at: Date.now() });
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    /* storage unavailable — email channel below still applies */
  }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: payload.name,
        phone: payload.phone,
        email: payload.email,
        enquiry_type: payload.type ?? (payload.source === "visit" ? "Site Visit" : "General"),
        property: payload.property ?? "-",
        message: payload.message,
        _subject: `IndiaHomez ${payload.source === "visit" ? "Site Visit" : "Enquiry"} — ${payload.name}`,
        _template: "table",
      }),
    });
    if (res.ok) return "email";
  } catch {
    /* fall through to local + WhatsApp fallback */
  }
  return "local";
}

export function whatsappEnquiryLink(payload: Pick<EnquiryPayload, "name" | "phone" | "message" | "property">): string {
  const text = `Hello IndiaHomez, I'm ${payload.name}. ${payload.property ? `Regarding: ${payload.property}. ` : ""}${payload.message} (Phone: ${payload.phone})`;
  return `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}
