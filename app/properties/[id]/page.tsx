import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, Check, MapPin, Ruler, BedDouble, Star } from "lucide-react";
import { PROPERTIES, getProperty } from "@/lib/properties";
import { SITE } from "@/lib/site";
import Gallery from "@/components/property/Gallery";
import SaveButton from "@/components/property/SaveButton";
import PropertyCard from "@/components/property/PropertyCard";
import Walkthrough from "@/components/property/Walkthrough";
import DayNightSlider from "@/components/property/DayNightSlider";
import InventoryExplorer from "@/components/property/InventoryExplorer";
import BookVisit from "@/components/property/BookVisit";
import Reveal from "@/components/ui/Reveal";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = getProperty(+id);
  if (!p) return { title: "Property not found" };
  return {
    title: `${p.title} — ${p.location}`,
    description: p.desc,
  };
}

export default async function PropertyDetailPage({ params }: Params) {
  const { id } = await params;
  const p = getProperty(+id);
  if (!p) notFound();

  const related = PROPERTIES.filter((x) => x.id !== p.id && x.type === p.type).slice(0, 3);
  const roomNames = ["Exterior View", "Living Room", "Kitchen & Dining", "Bedroom", "Amenities", "Location View"];
  const rooms = p.gallery.map((img, i) => ({ name: roomNames[i] ?? `Space ${i + 1}`, img }));
  const specs = [
    { icon: BedDouble, value: p.bhk, label: "Configuration" },
    { icon: Ruler, value: p.area, label: "Built-up Area" },
    { icon: Building2, value: p.builder, label: "Developer" },
    { icon: Star, value: p.rate, label: "Price/Sqft" },
  ];

  return (
    <>
      <div className="pt-[110px] pb-10">
        <div className="container-x">
          <Link href="/properties" className="mb-6 inline-flex items-center gap-2 text-[14px] font-semibold text-muted transition hover:text-navy">
            <ArrowLeft size={16} /> Back to listings
          </Link>

          <Reveal>
            <Gallery images={p.gallery} title={p.title} />
          </Reveal>

          <Reveal>
            <div className="mb-4 mt-10 flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="eyebrow">Experience</span>
                <h2 className="font-serif text-[24px] font-semibold">From afternoon to night</h2>
              </div>
              <span className="text-[13px] text-muted">Drag the slider — see how this home feels at golden hour.</span>
            </div>
            <DayNightSlider img={p.img} alt={`${p.title} at different times of day`} />
          </Reveal>

          <div className="mt-10 grid gap-11 lg:grid-cols-[1fr_360px]">
            <div>
              <Reveal>
                <span className={`mb-3.5 inline-block rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white ${p.featured ? "bg-orange" : "bg-navy"}`}>
                  {p.tag} · {p.status}
                </span>
                <h1 className="mb-3 font-serif text-[clamp(30px,4vw,38px)] font-semibold">{p.title}</h1>
                <div className="mb-7 flex items-center gap-2 text-[14px] text-muted">
                  <MapPin size={15} className="text-orange" /> {p.location} · {p.builder}
                </div>
              </Reveal>

              <div className="mb-9 grid grid-cols-2 gap-4 md:grid-cols-4">
                {specs.map(({ icon: Icon, value, label }, i) => (
                  <Reveal key={label} delay={i * 0.05}>
                    <div className="rounded-[4px] bg-soft p-5 text-center">
                      <Icon size={18} className="mx-auto mb-2.5 text-orange" />
                      <b className="block font-serif text-[16px] font-semibold text-ink">{value}</b>
                      <span className="text-[11.5px] text-muted">{label}</span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal>
                <div className="mb-2 border-b border-line pb-3">
                  <h2 className="font-serif text-[22px]">Overview</h2>
                </div>
                <p className="mb-3.5 text-body">{p.desc}</p>
                <p className="text-body">
                  Located in the prime area of {p.location}, {p.title} offers excellent
                  connectivity to major landmarks, workplaces, and social infrastructure.
                  Thoughtfully planned to blend comfort, privacy, and modern living, this property
                  is a perfect choice for discerning home seekers and investors alike.
                </p>
              </Reveal>

              <Reveal>
                <div className="mb-5 mt-9 border-b border-line pb-3">
                  <h2 className="font-serif text-[22px]">Amenities</h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {p.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-2.5 rounded-[4px] bg-soft px-3.5 py-3 text-[13.5px] font-semibold text-body">
                      <Check size={16} className="shrink-0 text-orange" /> {a}
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal>
                <div className="mb-5 mt-10 border-b border-line pb-3">
                  <h2 className="font-serif text-[22px]">Walk through it</h2>
                </div>
                <Walkthrough rooms={rooms} title={p.title} />
              </Reveal>

              <Reveal>
                <div className="mb-5 mt-10 border-b border-line pb-3">
                  <h2 className="font-serif text-[22px]">
                    {p.type === "Plots" ? "Community layout" : p.type === "Apartments" ? "Floors & homes" : "Villa layout"}
                  </h2>
                </div>
                <InventoryExplorer p={p} />
              </Reveal>
            </div>

            <aside className="lg:sticky lg:top-[96px] lg:self-start">
              <Reveal delay={0.1}>
                <div className="card p-7 shadow-[0_1px_2px_rgba(0,28,102,.05),0_2px_8px_rgba(0,28,102,.05)]">
                  <div className="font-serif text-[34px] font-semibold leading-none text-navy">
                    {p.price} <small className="font-sans text-[13px] font-semibold text-muted">{p.rate}</small>
                  </div>
                  <div className="mt-1.5 text-[13.5px] text-muted">Approx. {p.bhk} · {p.area} built-up</div>
                  <div className="my-5 h-px bg-line" />
                  <ul className="mb-6 grid gap-3 text-[13.5px] font-semibold text-body">
                    {["Verified & Trusted Developer", "Transparent Pricing, No Hidden Costs", "Flexible Possession Timelines", "Expert Advisor Support"].map((t) => (
                      <li key={t} className="flex items-center gap-2.5"><Check size={15} className="shrink-0 text-orange" /> {t}</li>
                    ))}
                  </ul>
                  <BookVisit propertyTitle={p.title} propertyId={p.id} />
                  <Link href="/contact" className="btn btn-outline mt-2.5 w-full">Enquire Now</Link>
                  <div className="mt-2.5"><SaveButton id={p.id} block /></div>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-5 flex items-center gap-4 rounded-[var(--radius-card)] bg-soft p-5">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-navy font-serif text-[20px] text-white">{p.agent.charAt(0)}</div>
                  <div>
                    <b className="block text-[14.5px] text-ink">{p.agent}</b>
                    <span className="text-[12.5px] text-muted">{p.agentRole} · {SITE.name}</span>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section section-soft">
          <div className="container-x">
            <Reveal>
              <h2 className="section-title mb-10">More properties like this</h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <PropertyCard key={r.id} p={r} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
