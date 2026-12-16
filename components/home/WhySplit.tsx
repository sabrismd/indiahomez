import Link from "next/link";
import { MessageSquare, PiggyBank, ShieldCheck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Parallax from "@/components/ui/Parallax";
import Counter from "@/components/ui/Counter";

const FEATURES = [
  { icon: ShieldCheck, title: "Verified, trusted developers", text: "Every listing is backed by a vetted developer with a proven track record." },
  { icon: PiggyBank, title: "Transparent, no-hidden-cost pricing", text: "See the full price upfront — no surprises, no hidden charges." },
  { icon: MessageSquare, title: "Dedicated advisor support", text: "Personalized guidance from experts who know the local market." },
];

export default function WhySplit() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1" x={-40} y={0}>
            <div className="relative h-[340px] overflow-hidden rounded-[var(--radius-card)] md:h-[460px]">
              <Parallax speed={0.08} className="h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4b0c3?auto=format&fit=crop&w=1200&q=80"
                  alt="Premium IndiaHomez residence"
                  className="h-[120%] w-full -translate-y-[8%] object-cover"
                  loading="lazy"
                />
              </Parallax>
              <div className="absolute bottom-6 left-6 flex items-center gap-3.5 rounded-lg bg-white px-5 py-4 shadow-[0_6px_24px_rgba(0,28,102,.08)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange text-white">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <b className="font-serif text-[24px] leading-none text-navy">
                    <Counter to={100} suffix="%" />
                  </b>
                  <span className="text-[12px] font-semibold text-muted">Verified Listings</span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="eyebrow">Why IndiaHomez</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title mb-4">
                A buying experience built on trust and clarity
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mb-8 text-body">
                We cut through the noise of real estate with verified listings, transparent pricing,
                and genuine expert guidance — so you can focus on what matters: finding the right home.
              </p>
            </Reveal>
            <ul className="mb-9 grid gap-5">
              {FEATURES.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={0.1 + i * 0.06}>
                  <li className="flex items-start gap-3.5">
                    <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-navy-050 text-navy">
                      <Icon size={21} />
                    </div>
                    <div>
                      <b className="mb-0.5 block text-[15.5px] text-ink">{title}</b>
                      <span className="text-[14px] text-muted">{text}</span>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.2}>
              <Link href="/about" className="btn btn-primary">Learn more about us</Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
