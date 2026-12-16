import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";

export default function CtaBand() {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[var(--radius-card)] px-7 py-14 text-white md:px-14 md:py-16">
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(110deg,var(--color-navy)_0%,var(--color-navy-600)_60%,#1a3d8c_100%)]" />
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(254,102,1,.25),transparent_50%)]" />
            <div aria-hidden className="animate-float absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div aria-hidden className="animate-spin-slow absolute -right-10 -top-14 h-72 w-72 rounded-full border border-dashed border-white/15" />
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-8">
              <div className="max-w-[560px]">
                <h2 className="font-serif text-[clamp(26px,3.5vw,38px)] font-semibold text-white">
                  Looking to list your property?
                </h2>
                <p className="mt-3 text-[15px] text-white/75">
                  Reach thousands of serious buyers. List your apartment, plot, or villa with
                  IndiaHomez and get premium exposure.
                </p>
              </div>
              <Magnetic>
                <Link href="/contact" className="btn btn-accent btn-lg">
                  Add Your Listing <ArrowRight size={17} />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
