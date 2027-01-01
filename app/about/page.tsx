import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MessageSquare, PiggyBank, ShieldCheck, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Parallax from "@/components/ui/Parallax";
import Counter from "@/components/ui/Counter";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Premium Real Estate Made Simple",
  description: "Learn about IndiaHomez — India's trusted platform for verified premium residential properties. Built on transparency, trust, and expert guidance.",
};

const VALUES = [
  { icon: ShieldCheck, title: "Verified & Trusted", text: "Every property and developer on IndiaHomez is thoroughly vetted, so you only ever see listings you can trust." },
  { icon: PiggyBank, title: "Transparent Pricing", text: "We believe in full clarity. No hidden costs, no surprises — just the real price, upfront, every time." },
  { icon: MessageSquare, title: "Customer First", text: "Your goals come before everything. We listen, advise, and support you from first search to final possession." },
];

const STATS = [
  { count: 1200, suffix: "+", label: "Verified Properties" },
  { count: 8, suffix: "+", label: "Prime Cities" },
  { count: 150, suffix: "K+", label: "Happy Clients" },
  { count: 98, suffix: "%", label: "Satisfaction" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(115deg,var(--color-navy)_0%,var(--color-navy-600)_100%)] pb-20 pt-[150px] text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(254,102,1,.18),transparent_50%)]" />
        <div className="container-x relative z-10">
          <div className="mb-4 text-[13px] tracking-wide text-white/60">Home / About</div>
          <h1 className="max-w-[720px] font-serif text-[clamp(34px,5vw,54px)] font-semibold leading-[1.08] text-white">
            Built on trust, crafted for you
          </h1>
          <p className="mt-3.5 max-w-[560px] text-white/75">
            IndiaHomez was created to make property buying and selling simple, transparent, and
            genuinely rewarding.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className="order-2 lg:order-1" x={-40} y={0}>
              <div className="relative h-[340px] overflow-hidden rounded-[var(--radius-card)] md:h-[480px]">
                <Parallax speed={0.08} className="h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                    alt="IndiaHomez story"
                    className="h-[120%] w-full -translate-y-[8%] object-cover"
                    loading="lazy"
                  />
                </Parallax>
                <div className="absolute bottom-7 right-7 rounded-[4px] bg-navy px-6 py-5 text-white">
                  <b className="block font-serif text-[30px] font-semibold text-orange">2018</b>
                  <span className="text-[11px] uppercase tracking-[0.1em]">Est. in Chennai</span>
                </div>
              </div>
            </Reveal>

            <div className="order-1 lg:order-2">
              <Reveal><span className="eyebrow">Our Story</span></Reveal>
              <Reveal delay={0.05}><h2 className="section-title mb-5">Reimagining how India finds its homes</h2></Reveal>
              <Reveal delay={0.1}>
                <p className="mb-4 text-body">
                  Real estate in India has long been a journey filled with uncertainty — unverified
                  listings, hidden costs, and confusing dealings. IndiaHomez was born to change that.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mb-4 text-body">
                  Founded by {SITE.owner} and headquartered in {SITE.addressLines.join(" ")}, IndiaHomez has been on
                  a mission since 2018 to bring transparency and trust to every step of the property
                  journey. We handpick listings from vetted developers, show you the full picture
                  upfront, and connect you with experts who genuinely know the local market.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-body">
                  Today, thousands of families across India have found their dream homes through
                  IndiaHomez, and we continue to grow our reach with the same simple promise:
                  verified properties, honest guidance, and an experience that puts you first.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(120deg,var(--color-navy)_0%,var(--color-navy-600)_100%)] py-16 text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(254,102,1,.18),transparent_45%)]" />
        <div className="container-x relative grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div>
                <b className="block font-serif text-[clamp(36px,5vw,52px)] font-semibold leading-none text-white">
                  <Counter to={s.count} suffix={s.suffix} />
                </b>
                <span className="mt-2.5 block text-[13px] text-white/70">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-[640px] text-center">
            <Reveal><span className="eyebrow eyebrow-center justify-center">Our Values</span></Reveal>
            <Reveal delay={0.05}><h2 className="section-title">What we stand for</h2></Reveal>
            <Reveal delay={0.1}>
              <p className="section-sub mx-auto">
                The principles that guide every listing, every interaction, and every decision we make.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card h-full p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_6px_24px_rgba(0,28,102,.08)]">
                  <div className="mb-5 flex h-[50px] w-[50px] items-center justify-center rounded-xl bg-navy-050 text-navy">
                    <Icon size={23} />
                  </div>
                  <h3 className="mb-2 font-serif text-[18px]">{title}</h3>
                  <p className="text-[14px] text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-card)] px-7 py-14 text-white md:px-14">
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(110deg,var(--color-navy)_0%,var(--color-navy-600)_60%,#1a3d8c_100%)]" />
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(254,102,1,.25),transparent_50%)]" />
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-8">
                <div className="max-w-[560px]">
                  <h2 className="font-serif text-[clamp(26px,3.5vw,38px)] font-semibold text-white">Ready to find your next home?</h2>
                  <p className="mt-3 text-[15px] text-white/75">Join thousands of families who found their dream property with IndiaHomez. Start your search today.</p>
                </div>
                <Link href="/properties" className="btn btn-accent btn-lg">
                  Browse Properties <Sparkles size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
