import type { Metadata } from "next";
import { Mail, MapPin, Phone, UserRound } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import MapEmbed from "@/components/contact/MapEmbed";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/social/SocialIcons";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Add Listing",
  description: "Get in touch with IndiaHomez to enquire about a property, list your property, or speak with our expert advisors.",
};

export default function ContactPage() {
  const info: { icon: React.ComponentType<{ size?: number }>; label: string; value: React.ReactNode; href?: string }[] = [
    {
      icon: MapPin,
      label: "Office",
      value: (
        <>
          {SITE.addressLines.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
          <span className="mt-0.5 block text-[13px] font-medium text-white/60">LM: {SITE.landmark}</span>
        </>
      ),
    },
    { icon: UserRound, label: "Owner", value: SITE.owner },
    { icon: Phone, label: "Phone", value: SITE.phone, href: SITE.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: SITE.phone.replace("+91 ", ""), href: SITE.whatsapp },
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  ];

  const socials = [
    { icon: FacebookIcon, label: "Facebook", href: SITE.socials.facebook },
    { icon: InstagramIcon, label: "Instagram", href: SITE.socials.instagram },
    { icon: WhatsAppIcon, label: "WhatsApp", href: SITE.socials.whatsapp },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(115deg,var(--color-navy)_0%,var(--color-navy-600)_100%)] pb-20 pt-[150px] text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(254,102,1,.18),transparent_50%)]" />
        <div className="container-x relative z-10">
          <div className="mb-4 text-[13px] tracking-wide text-white/60">Home / Contact</div>
          <h1 className="font-serif text-[clamp(34px,5vw,54px)] font-semibold text-white">Let&apos;s talk</h1>
          <p className="mt-3.5 max-w-[560px] text-white/75">
            Enquire about a property, list your home, or simply speak with our advisors. We&apos;re here to help.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <div className="h-full rounded-[var(--radius-card)] bg-navy p-8 text-white sm:p-11">
                <h2 className="mb-3 font-serif text-[28px] font-semibold text-white">Get in touch with us</h2>
                <p className="mb-8 text-white/70">
                  Have a question about a listing, want to add your property, or need guidance on
                  your search? Reach out — our team responds quickly.
                </p>

                <ul>
                  {info.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className="flex items-start gap-4 border-b border-white/10 py-4 last:border-none">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-orange">
                        <Icon size={19} />
                      </div>
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.1em] text-white/55">{label}</span>
                        <b className="mt-0.5 block text-[15.5px]">
                          {href ? (
                            <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="transition hover:text-orange">
                              {value}
                            </a>
                          ) : (
                            value
                          )}
                        </b>
                      </div>
                    </li>
                  ))}
                  <li className="flex items-start gap-4 border-t border-white/10 py-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-orange">
                      <WhatsAppIcon size={19} />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.1em] text-white/55">Follow us</span>
                      <b className="mt-0.5 flex items-center gap-3 text-[15.5px]">
                        {socials.map(({ icon: Icon, label, href }) => (
                          <a
                            key={label}
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="transition hover:text-orange"
                          >
                            <Icon size={17} />
                          </a>
                        ))}
                        <span className="font-semibold">Facebook · Instagram · WhatsApp</span>
                      </b>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 rounded-lg bg-white/5 p-5 text-[13.5px] text-white/70">
                  Prefer to call? Reach {SITE.owner} directly at{" "}
                  <a href={SITE.phoneHref} className="font-bold text-white underline decoration-orange underline-offset-4">
                    {SITE.phone}
                  </a>
                  . Mon–Sat, 9am–7pm IST.
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card p-8 sm:p-11">
                <h2 className="mb-2 font-serif text-[28px] font-semibold">Send us a message</h2>
                <p className="mb-8 text-muted">Fill in the form below and we&apos;ll get back to you within 24 hours.</p>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <div className="mb-8">
              <span className="eyebrow">Visit Us</span>
              <h2 className="section-title">Find us in Ramapuram, Chennai</h2>
            </div>
            <MapEmbed />
          </Reveal>
        </div>
      </section>
    </>
  );
}
