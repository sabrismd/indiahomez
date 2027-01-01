"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Badge } from "@astryxdesign/core/Badge";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Heart,
  LayoutDashboard,
  LogOut,
  Mail,
  Phone,
  PlusCircle,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { ROLE_LABELS, useAuth } from "@/lib/auth";
import { useFavorites } from "@/lib/favorites";
import { PROPERTIES } from "@/lib/properties";
import { SITE } from "@/lib/site";

const ROLE_BADGE: Record<string, "blue" | "green" | "orange" | "neutral"> = {
  buyer: "blue",
  seller: "neutral",
  agent: "orange",
  builder: "green",
};

export default function DashboardPage() {
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const favs = useFavorites();

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  if (!ready || !user) {
    return (
      <section className="pb-24 pt-[160px]">
        <p className="text-center text-muted">Loading your dashboard…</p>
      </section>
    );
  }

  const savedProperties = PROPERTIES.filter((p) => favs.includes(p.id));
  const isPartner = user.role === "agent" || user.role === "builder";

  const stats = [
    { icon: Heart, label: "Saved Homes", value: String(favs.length) },
    { icon: CalendarCheck, label: "Visit Requests", value: "0" },
    { icon: ShieldCheck, label: "Account Type", value: ROLE_LABELS[user.role] },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(115deg,var(--color-navy)_0%,var(--color-navy-600)_100%)] pb-16 pt-[140px] text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(254,102,1,.18),transparent_50%)]" />
        <div className="container-x relative z-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#ffd9bf]">
              <LayoutDashboard size={14} /> My Dashboard
            </div>
            <h1 className="font-serif text-[clamp(28px,4vw,40px)] font-semibold text-white">
              Hello, {user.name.split(" ")[0]}
            </h1>
            <p className="mt-1 text-white/70">
              {user.company ? `${user.company} · ` : ""}
              {ROLE_LABELS[user.role]} account on {SITE.name}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge label={ROLE_LABELS[user.role]} variant={ROLE_BADGE[user.role]} />
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="btn btn-ghost-light !px-5 !py-2.5 !text-[13px]"
            >
              <LogOut size={15} /> Log Out
            </button>
          </div>
        </div>
      </section>

      <section className="section-tight py-12">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="card p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-navy-050 text-navy">
                    <Icon size={18} />
                  </div>
                  <b className="block font-serif text-[22px] font-semibold text-ink">{value}</b>
                  <span className="text-[12.5px] font-semibold text-muted">{label}</span>
                </div>
              ))}
            </div>

            <div>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-serif text-[24px] font-semibold">My Shortlist</h2>
                <Link href="/properties" className="link-arrow text-[13.5px]">
                  Browse more <ArrowRight size={15} />
                </Link>
              </div>
              {savedProperties.length === 0 ? (
                <div className="card p-8 text-center">
                  <Heart size={36} className="mx-auto mb-3 text-line" />
                  <p className="mb-1 font-semibold text-ink">No saved homes yet</p>
                  <p className="mb-5 text-[13.5px] text-muted">Tap the heart on any property to shortlist it here.</p>
                  <Link href="/properties" className="btn btn-primary !px-6 !py-2.5 !text-[13px]">
                    Explore Properties
                  </Link>
                </div>
              ) : (
                <div className="grid gap-4">
                  {savedProperties.map((p) => (
                    <Link
                      key={p.id}
                      href={`/properties/${p.id}`}
                      className="card group flex items-center gap-4 overflow-hidden p-3 pr-5 transition hover:shadow-md"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.img} alt={p.title} className="h-16 w-24 shrink-0 rounded-lg object-cover" loading="lazy" />
                      <div className="min-w-0 flex-1">
                        <b className="block truncate text-[15px] text-ink group-hover:text-navy">{p.title}</b>
                        <span className="text-[12.5px] text-muted">{p.location} · {p.bhk}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-serif text-[17px] font-semibold text-navy">{p.price}</div>
                        <span className="text-[11.5px] font-semibold text-orange">View →</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {isPartner && (
              <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-navy p-7 text-white">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_10%,rgba(254,102,1,.25),transparent_55%)]" />
                <div className="relative">
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ffd9bf]">
                    <Building2 size={14} /> Partner Console
                  </div>
                  <h3 className="font-serif text-[24px] font-semibold text-white">Your business workspace is coming</h3>
                  <p className="mt-2 max-w-[520px] text-[14px] text-white/70">
                    Lead inbox, listing manager, branded storefront and analytics will live here
                    when the B2B platform launches. Your partner account is already registered —
                    listings you add today via the contact form get priority onboarding.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/contact" className="btn btn-accent !px-6 !py-3 !text-[13px]">
                      <PlusCircle size={15} /> Add a Listing
                    </Link>
                    <Link href="/partner" className="btn btn-ghost-light !px-6 !py-3 !text-[13px]">
                      Explore Partner Platform
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <aside className="grid content-start gap-5">
            <div className="card p-6 text-center">
              <Image
                src={`${SITE.basePath}/images/logo-mark.png`}
                alt=""
                width={507}
                height={440}
                className="mx-auto h-16 w-auto"
              />
              <div className="mx-auto mt-2 flex h-14 w-14 items-center justify-center rounded-full bg-navy font-serif text-[22px] text-white">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <b className="mt-3 block text-[16px] text-ink">{user.name}</b>
              <span className="text-[13px] text-muted">{ROLE_LABELS[user.role]}{user.company ? ` · ${user.company}` : ""}</span>
              <div className="mt-5 grid gap-2.5 border-t border-line pt-5 text-left text-[13.5px]">
                <p className="flex items-center gap-2.5 text-body"><Mail size={15} className="text-orange" /> {user.email}</p>
                {user.phone && (
                  <p className="flex items-center gap-2.5 text-body"><Phone size={15} className="text-orange" /> {user.phone}</p>
                )}
                <p className="flex items-center gap-2.5 text-body"><UserRound size={15} className="text-orange" /> Member since 2026</p>
              </div>
              <p className="mt-5 rounded-lg bg-navy-050 p-3.5 text-[12px] leading-relaxed text-navy">
                Demo workspace — secure cloud accounts arrive with the B2B backend launch.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
