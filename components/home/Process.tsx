import Reveal from "@/components/ui/Reveal";

const STEPS = [
  { num: "01", title: "Search & Discover", text: "Browse verified listings filtered by your preferred type, city, and budget to find the right match." },
  { num: "02", title: "Connect with Advisor", text: "Enquire about a property and get connected with a dedicated expert who guides you through every detail." },
  { num: "03", title: "Inspect & Compare", text: "Visit the property, compare options, and review transparent pricing with no hidden surprises." },
  { num: "04", title: "Own Your Home", text: "Complete the purchase with confidence, supported by our team from paperwork to possession." },
];

export default function Process() {
  return (
    <section id="process" className="section section-soft">
      <div className="container-x">
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <Reveal><span className="eyebrow eyebrow-center justify-center">How It Works</span></Reveal>
          <Reveal delay={0.05}><h2 className="section-title">Your path to the perfect home</h2></Reveal>
          <Reveal delay={0.1}>
            <p className="section-sub mx-auto">
              A simple, transparent process designed to make property hunting effortless from start to finish.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.07}>
              <div className="group relative h-full rounded-[var(--radius-card)] border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_6px_24px_rgba(0,28,102,.08)]">
                <div className="mb-3.5 font-serif text-[44px] font-bold leading-none text-navy-050 transition-colors duration-300 group-hover:text-orange">
                  {s.num}
                </div>
                <h3 className="mb-2 font-serif text-[19px]">{s.title}</h3>
                <p className="text-[14px] text-muted">{s.text}</p>
                <div className="absolute right-6 top-7 h-2 w-2 rounded-full bg-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
