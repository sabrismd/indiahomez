"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Selector } from "@astryxdesign/core/Selector";
import { useToast } from "@astryxdesign/core/Toast";
import { ROLE_LABELS, useAuth } from "@/lib/auth";
import type { Role } from "@/lib/api";
import { SITE } from "@/lib/site";

const ROLE_OPTIONS: { value: Role; label: string; description: string }[] = [
  { value: "buyer", label: "Buyer", description: "I'm looking for a home" },
  { value: "seller", label: "Seller", description: "I want to sell a property" },
  { value: "agent", label: "Agent / Broker", description: "I deal properties for clients" },
  { value: "builder", label: "Builder / Developer", description: "I build projects" },
];

const schema = z
  .object({
    name: z.string().min(2, "Please enter your full name"),
    email: z.string().email("Enter a valid email address"),
    phone: z.string().regex(/^[+]?[\d\s-]{8,16}$/, "Enter a valid phone number"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirm: z.string(),
    role: z.enum(["buyer", "seller", "agent", "builder"]),
    company: z.string().optional(),
    terms: z.boolean().refine((v) => v, "Please accept the terms to continue"),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  })
  .refine((d) => !(d.role === "agent" || d.role === "builder") || (d.company ?? "").trim().length >= 2, {
    message: "Company name is required for agents and builders",
    path: ["company"],
  });

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

function SignupForm() {
  const router = useRouter();
  const params = useSearchParams();
  const showToast = useToast();
  const { signup } = useAuth();

  const preselect = params.get("role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState<Role>(
    preselect === "agent" || preselect === "builder" || preselect === "seller" ? preselect : "buyer"
  );
  const [company, setCompany] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  const isPartner = role === "agent" || role === "builder";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ name, email, phone, password, confirm, role, company, terms });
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
    setBusy(true);
    try {
      await signup({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        role,
        company: company.trim() || undefined,
      });
      showToast({ body: `Welcome to IndiaHomez, ${name.trim().split(" ")[0]}!`, type: "info" });
      router.push("/dashboard");
    } catch (err) {
      showToast({ body: err instanceof Error ? err.message : "Sign up failed. Please try again.", type: "error" });
      setBusy(false);
    }
  };

  const status = (key: keyof Errors) =>
    errors[key] ? { type: "error" as const, message: errors[key] } : undefined;

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <TextInput label="Full Name" isRequired value={name} onChange={setName} placeholder="Your name" status={status("name")} autoComplete="name" />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Email" type="email" isRequired value={email} onChange={setEmail} placeholder="you@example.com" status={status("email")} autoComplete="email" />
        <TextInput label="Phone" type="tel" isRequired value={phone} onChange={setPhone} placeholder="+91 ..." status={status("phone")} autoComplete="tel" />
      </div>
      <Selector
        label="I am a"
        isRequired
        options={ROLE_OPTIONS}
        value={role}
        onChange={(v) => setRole((v as Role) ?? "buyer")}
        placeholder="Choose your role"
        presentation="adaptive"
        status={status("role")}
      />
      {isPartner && (
        <TextInput
          label="Company / Agency Name"
          isRequired
          value={company}
          onChange={setCompany}
          placeholder="e.g. Skyline Realty"
          status={status("company")}
        />
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Password" type="password" isRequired value={password} onChange={setPassword} placeholder="Min. 6 characters" status={status("password")} autoComplete="new-password" />
        <TextInput label="Confirm Password" type="password" isRequired value={confirm} onChange={setConfirm} placeholder="Repeat password" status={status("confirm")} autoComplete="new-password" />
      </div>
      <label className="flex cursor-pointer items-start gap-2.5 text-[13px] text-body">
        <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--color-navy)]" />
        <span>
          I agree to the IndiaHomez Terms of Use and Privacy Policy, and to be contacted about my
          account and enquiries. {isPartner && "As a business partner, I accept the partner listing guidelines."}
        </span>
      </label>
      {errors.terms && <p className="-mt-2 text-[12.5px] font-semibold text-red-600">{errors.terms}</p>}
      <Button type="submit" label={busy ? "Creating account…" : `Sign Up as ${ROLE_LABELS[role]}`} variant="primary" size="lg" isLoading={busy} />
      <p className="text-center text-[12px] text-muted">
        Demo mode for now — accounts are stored on this device until the secure B2B backend launches.
      </p>
    </form>
  );
}

export default function SignupPage() {
  return (
    <section className="bg-soft pb-24 pt-[140px]">
      <div className="container-x">
        <div className="mx-auto max-w-[560px]">
          <div className="card p-8 shadow-sm sm:p-10">
            <div className="mb-8 flex flex-col items-center text-center">
              <Image src={`${SITE.basePath}/images/logo.png`} alt="IndiaHomez" width={1057} height={847} className="h-28 w-auto" />
              <h1 className="mt-6 font-serif text-[30px] font-semibold">Create your account</h1>
              <p className="mt-1.5 max-w-[380px] text-[14px] text-muted">
                One account for buying, selling and partnering — join as a buyer, seller, agent or builder.
              </p>
            </div>
            <Suspense fallback={<p className="py-10 text-center text-muted">Loading sign-up form…</p>}>
              <SignupForm />
            </Suspense>
            <p className="mt-6 text-center text-[14px] text-muted">
              Already have an account?{" "}
              <Link href="/login" className="font-bold text-navy underline decoration-orange decoration-2 underline-offset-4">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
