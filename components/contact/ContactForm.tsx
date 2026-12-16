"use client";

import { useState } from "react";
import { z } from "zod";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { Selector } from "@astryxdesign/core/Selector";
import { useToast } from "@astryxdesign/core/Toast";

const ENQUIRY_OPTIONS = [
  { value: "enquire", label: "Property Enquiry" },
  { value: "listing", label: "Add a Listing" },
  { value: "advisor", label: "Talk to an Advisor" },
  { value: "other", label: "Other" },
];

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().regex(/^[+]?[\d\s-]{8,16}$/, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  type: z.string(),
  message: z.string().min(10, "Tell us a little more (at least 10 characters)"),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

export default function ContactForm() {
  const showToast = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState<string | null>("enquire");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ name, phone, email, type: type ?? "", message });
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
    // Static site: no backend. Simulate the send and confirm with a toast.
    setTimeout(() => {
      setSending(false);
      showToast({ body: "Your enquiry has been sent. We'll get back to you shortly.", type: "info" });
      setName(""); setPhone(""); setEmail(""); setType("enquire"); setMessage("");
    }, 800);
  };

  const status = (key: keyof Errors) => (errors[key] ? { type: "error" as const, message: errors[key] } : undefined);

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          label="Full Name"
          isRequired
          value={name}
          onChange={setName}
          placeholder="Your name"
          status={status("name")}
          autoComplete="name"
        />
        <TextInput
          label="Phone"
          type="tel"
          isRequired
          value={phone}
          onChange={setPhone}
          placeholder="+91 ..."
          status={status("phone")}
          autoComplete="tel"
        />
      </div>
      <TextInput
        label="Email"
        type="email"
        isRequired
        value={email}
        onChange={setEmail}
        placeholder="you@example.com"
        status={status("email")}
        autoComplete="email"
      />
      <Selector
        label="Enquiry Type"
        options={ENQUIRY_OPTIONS}
        value={type ?? undefined}
        onChange={(v) => setType(v ?? "enquire")}
        placeholder="Choose a topic"
      />
      <TextArea
        label="Message"
        isRequired
        value={message}
        onChange={setMessage}
        placeholder="Tell us about the property or how we can help you..."
        rows={5}
        status={status("message")}
      />
      <Button
        type="submit"
        label={sending ? "Sending…" : "Send Message"}
        variant="primary"
        size="lg"
        isLoading={sending}
      />
      <p className="text-[13px] text-muted">
        By submitting this form, you agree to be contacted by IndiaHomez regarding your enquiry.
      </p>
    </form>
  );
}
