import { Quote, Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const TESTIMONIALS = [
  {
    name: "Karthik R.",
    role: "Bought a 3 BHK in Porur",
    text: "The team showed me the full price upfront and never pushed. My advisor knew every street around Porur. Closed in six weeks.",
  },
  {
    name: "Sneha M.",
    role: "Sold a plot in Coimbatore",
    text: "I listed my plot on a Monday and had serious buyers by the weekend. Transparent, quick, and genuinely professional.",
  },
  {
    name: "Arjun & Divya",
    role: "First-home buyers, Chennai",
    text: "We started with zero knowledge and ended up in a villa we love. Every question got answered honestly. That trust mattered.",
  },
];

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <Reveal><span className="eyebrow eyebrow-center justify-center">Client Stories</span></Reveal>
          <Reveal delay={0.05}><h2 className="section-title">Families who found their place</h2></Reveal>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="card relative h-full p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_6px_24px_rgba(0,28,102,.08)]">
                <Quote size={30} className="mb-4 text-orange/25" />
                <blockquote className="text-[14.5px] leading-relaxed text-body">{t.text}</blockquote>
                <figcaption className="mt-6 flex items-center justify-between border-t border-line pt-4">
                  <div>
                    <b className="block text-[14px] text-ink">{t.name}</b>
                    <span className="text-[12px] text-muted">{t.role}</span>
                  </div>
                  <span className="flex gap-0.5 text-orange">
                    {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={12} fill="currentColor" strokeWidth={0} />)}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
