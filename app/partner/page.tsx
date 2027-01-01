import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  FileJson,
  Handshake,
  Inbox,
  ShieldCheck,
  Store,
  Users,
  Wallet,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "For Business — Partner With IndiaHomez",
  description:
    "IndiaHomez B2B platform for builders, agents and channel partners: verified listings, lead management, branded storefronts and analytics. Join the waitlist.",
};

const ROLES = [
  {
    icon: Building2,
    title: "Builders & Developers",
    text: "Launch projects with verified badges, floor-wise inventory and document-ready listings that serious buyers trust.",
    role: "builder",
    cta: "Join as a Builder",
  },
  {
    icon: Users,
    title: "Agents & Brokers",
    text: "Manage multiple clients from one workspace — shortlists, enquiries and visit scheduling in a single partner console.",
    role: "agent",
    cta: "Join as an Agent",
  },
  {
    icon: Handshake,
    title: "Channel Partners",
    text: "Distribute and co-sell partner inventory with transparent payout tracking and campaign-ready creatives.",
    role: "seller",
    cta: "Become a Partner",
  },
];

const FEATURES = [
  { icon: ShieldCheck, title: "Verified Listing Engine", text: "Every project and plot passes document and developer verification before it goes live." },
  { icon: Inbox, title: "Lead Manager", text: "Enquiries, callbacks and visit bookings flow into one inbox — no missed buyer ever again." },
  { icon: Store, title: "Branded Storefronts", text: "Your own mini-site on IndiaHomez with your logo, inventory and contact channels." },
  { icon: BarChart3, title: "Analytics Dashboard", text: "Views, saves, enquiry rate and locality demand — know what buyers actually want." },
  { icon: FileJson, title: "API Access", text: "Push inventory from your CRM and pull leads back, through documented REST APIs." },
  { icon: Wallet, title: "Platform Billing", text: "Subscription plans with secure payments, invoices and GST-ready billing." },
];

const STEPS = [
  { num: "01", title: "Create your partner account", text: "Sign up with your business role and company details. Takes under two minutes." },
  { num: "02", title: "Onboard your inventory", text: "Add projects, plots and resale homes — our team verifies and publishes them." },
  { num: "03", title: "Receive & convert leads", text: "Get structured enquiries with buyer intent, and close deals from your dashboard." },
];

export default function PartnerPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(115deg,var(--color-navy)_0%,var(--color-navy-600)_100%)] pb-24 pt-[160px] text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(254,102,1,.2),transparent_50%)]" />
        <div aria-hidden className="animate-float absolute -right-24 top-24 h-72 w-72 rounded-full bg-orange/15 blur-[70px]" />
        <div className="container-x relative z-10 max-w-[820px]">
          <span className="eyebrow">IndiaHomez for Business</span>
          <h1 className="font-serif text-[clamp(36px,5.5vw,58px)] font-semibold leading-[1.05] text-white">
            Sell smarter, on a platform built for partners
          </h1>
          <p className="mt-5 max-w-[600px] text-[16.5px] leading-relaxed text-white/75">
            We&apos;re opening IndiaHomez as a B2B marketplace for builders, agents and channel
            partners. Join now to lock in founding-partner onboarding — accounts are live and
            inventory onboarding has begun.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Link href="/signup?role=builder" className="btn btn-accent btn-lg">
              Create Partner Account <ArrowRight size={16} />
            </Link>
            <a href={`mailto:${SITE.email}?subject=IndiaHomez%20Partner%20Enquiry`} className="btn btn-ghost-light btn-lg">
              Talk to Sales
            </a>
          </div>
          <p className="mt-4 text-[13px] text-white/50">
            Partner helpline: {SITE.phone} · {SITE.email}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-[640px] text-center">
            <Reveal><span className="eyebrow eyebrow-center justify-center">Who It&apos;s For</span></Reveal>
            <Reveal delay={0.05}><h2 className="section-title">Built for every side of the deal</h2></Reveal>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {ROLES.map(({ icon: Icon, title, text, role, cta }, i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div className="card flex h-full flex-col p-7 transition hover:-translate-y-1 hover:shadow-[0_6px_24px_rgba(0,28,102,.08)]">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-050 text-navy">
                    <Icon size={23} />
                  </div>
                  <h3 className="mb-2 font-serif text-[20px]">{title}</h3>
                  <p className="mb-6 flex-1 text-[14px] leading-relaxed text-muted">{text}</p>
                  <Link href={`/signup?role=${role}`} className="link-arrow text-[13.5px]">
                    {cta} <ArrowRight size={15} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-[640px] text-center">
            <Reveal><span className="eyebrow eyebrow-center justify-center">Platform as a Service</span></Reveal>
            <Reveal delay={0.05}><h2 className="section-title">Everything a property business needs, in one place</h2></Reveal>
            <Reveal delay={0.1}>
              <p className="section-sub mx-auto">
                From first enquiry to registration day — the IndiaHomez partner platform is being
                rolled out in phases. Partner accounts are open today.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 3) * 0.07}>
                <div className="card h-full p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] bg-orange-050 text-orange">
                    <Icon size={21} />
                  </div>
                  <h3 className="mb-1.5 font-sans text-[16px] font-bold text-ink">{title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-[640px] text-center">
            <Reveal><span className="eyebrow eyebrow-center justify-center">How It Works</span></Reveal>
            <Reveal delay={0.05}><h2 className="section-title">Live in three steps</h2></Reveal>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.07}>
                <div className="group relative h-full rounded-[var(--radius-card)] border border-line bg-white p-7 transition hover:-translate-y-1 hover:border-transparent hover:shadow-[0_6px_24px_rgba(0,28,102,.08)]">
                  <div className="mb-3.5 font-serif text-[44px] font-bold leading-none text-navy-050 transition-colors group-hover:text-orange">{s.num}</div>
                  <h3 className="mb-2 font-serif text-[19px]">{s.title}</h3>
                  <p className="text-[14px] leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-card)] px-7 py-14 text-center text-white md:px-14">
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(110deg,var(--color-navy)_0%,var(--color-navy-600)_60%,#1a3d8c_100%)]" />
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(254,102,1,.28),transparent_55%)]" />
              <div className="relative z-10 mx-auto max-w-[640px]">
                <h2 className="font-serif text-[clamp(26px,3.5vw,38px)] font-semibold text-white">
                  Founding partners get first access
                </h2>
                <p className="mt-3 text-[15px] text-white/75">
                  Create your free partner account today and our team will help onboard your
                  inventory ahead of the public platform launch.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                  <Link href="/signup?role=agent" className="btn btn-accent btn-lg">
                    Join as Partner <ArrowRight size={16} />
                  </Link>
                  <Link href="/contact" className="btn btn-ghost-light btn-lg">Book a Demo Call</Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
