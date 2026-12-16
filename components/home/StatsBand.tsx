import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";

const STATS = [
  { count: 1200, suffix: "+", label: "Verified Properties" },
  { count: 8, suffix: "+", label: "Prime Cities" },
  { count: 150, suffix: "K+", label: "Happy Clients" },
  { count: 98, suffix: "%", label: "Client Satisfaction" },
];

export default function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(120deg,var(--color-navy)_0%,var(--color-navy-600)_100%)] py-16 text-white md:py-20">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(254,102,1,.18),transparent_45%)]" />
      <div aria-hidden className="animate-float absolute -left-20 top-1/2 h-64 w-64 rounded-full bg-orange/10 blur-3xl" />
      <div className="container-x relative grid grid-cols-2 gap-8 text-center md:grid-cols-4 md:gap-6">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div>
              <b className="block font-serif text-[clamp(36px,5vw,54px)] font-semibold leading-none text-white">
                <Counter to={s.count} suffix={s.suffix} />
              </b>
              <span className="mt-2.5 block text-[13px] tracking-wide text-white/70">{s.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
