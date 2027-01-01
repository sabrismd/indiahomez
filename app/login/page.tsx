"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { useToast } from "@astryxdesign/core/Toast";
import { useAuth } from "@/lib/auth";
import { SITE } from "@/lib/site";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

export default function LoginPage() {
  const router = useRouter();
  const showToast = useToast();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ email, password });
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
      const user = await login(email.trim(), password);
      showToast({ body: `Welcome back, ${user.name.split(" ")[0]}!`, type: "info" });
      router.push("/dashboard");
    } catch (err) {
      showToast({ body: err instanceof Error ? err.message : "Login failed. Please try again.", type: "error" });
      setBusy(false);
    }
  };

  const status = (key: keyof Errors) =>
    errors[key] ? { type: "error" as const, message: errors[key] } : undefined;

  return (
    <section className="bg-soft pb-24 pt-[140px]">
      <div className="container-x">
        <div className="mx-auto max-w-[480px]">
          <div className="card p-8 shadow-sm sm:p-10">
            <div className="mb-8 flex flex-col items-center text-center">
              <Image
                src={`${SITE.basePath}/images/logo.png`}
                alt="IndiaHomez"
                width={1057}
                height={847}
                className="h-28 w-auto"
              />
              <h1 className="mt-6 font-serif text-[30px] font-semibold">Welcome back</h1>
              <p className="mt-1.5 text-[14px] text-muted">
                Log in to your IndiaHomez account — buyers, sellers, agents and builders.
              </p>
            </div>

            <form onSubmit={submit} noValidate className="grid gap-4">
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
              <TextInput
                label="Password"
                type="password"
                isRequired
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
                status={status("password")}
                autoComplete="current-password"
              />
              <Button type="submit" label={busy ? "Logging in…" : "Log In"} variant="primary" size="lg" isLoading={busy} />
            </form>

            <div className="mt-6 rounded-lg bg-navy-050 p-4 text-[13px] leading-relaxed text-navy">
              <b>Demo account</b> — email <code className="font-semibold">demo@indiahomez.com</code>, password{" "}
              <code className="font-semibold">demo1234</code>. Real accounts with secure backend
              login are on the roadmap (B2B platform).
            </div>

            <p className="mt-6 text-center text-[14px] text-muted">
              New to IndiaHomez?{" "}
              <Link href="/signup" className="font-bold text-navy underline decoration-orange decoration-2 underline-offset-4">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
