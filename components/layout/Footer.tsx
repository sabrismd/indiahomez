import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/social/SocialIcons";
import { SITE } from "@/lib/site";

const EXPLORE = [
  { href: "/properties?type=Apartments", label: "Apartments" },
  { href: "/properties?type=Plots", label: "Plots" },
  { href: "/properties?type=Villas", label: "Villas" },
  { href: "/properties", label: "All Properties" },
  { href: "/about", label: "About Us" },
];

const COMPANY = [
  { href: "/about", label: "About IndiaHomez" },
  { href: "/#process", label: "How It Works" },
  { href: "/partner", label: "For Business" },
  { href: "/contact", label: "Add a Listing" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  const yr = new Date().getFullYear();
  const socials = [
    { icon: FacebookIcon, label: "Facebook", href: SITE.socials.facebook },
    { icon: InstagramIcon, label: "Instagram", href: SITE.socials.instagram },
    { icon: WhatsAppIcon, label: "WhatsApp", href: SITE.socials.whatsapp },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0a0f24] pt-16 text-white/70">
      <div className="container-x">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-12">
          <div>
            <Link href="/" aria-label="IndiaHomez home" className="inline-block">
              <Image
                src={`${SITE.basePath}/images/logo.png`}
                alt="IndiaHomez"
                width={1057}
                height={847}
                className="h-24 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-5 max-w-[320px] text-sm leading-relaxed">
              India&apos;s trusted destination to discover, buy, and sell premium residential
              properties. Verified listings, transparent dealings, and expert guidance.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/8 transition hover:-translate-y-0.5 hover:bg-orange hover:text-white"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-white">Explore</h4>
            <ul className="grid gap-3 text-sm">
              {EXPLORE.map((l) => (
                <li key={l.label}>
                  <Link className="transition hover:pl-1 hover:text-orange" href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-white">Company</h4>
            <ul className="grid gap-3 text-sm">
              {COMPANY.map((l) => (
                <li key={l.label}>
                  <Link className="transition hover:pl-1 hover:text-orange" href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-white">Get in Touch</h4>
            <ul className="grid gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-orange" />
                <div>
                  {SITE.addressLines.map((line) => (
                    <span key={line} className="block font-semibold text-white">{line}</span>
                  ))}
                  <span className="mt-1 block text-white/55">LM: {SITE.landmark}</span>
                  <span className="mt-1 block">Owner: {SITE.owner} · {SITE.name}</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-orange" />
                <a href={SITE.phoneHref} className="transition hover:text-white">{SITE.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-orange" />
                <a href={`mailto:${SITE.email}`} className="transition hover:text-white">{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-6 text-[13px]">
          <span>© {yr} {SITE.name} · {SITE.owner}. All rights reserved.</span>
          <span className="flex gap-4">
            <a href="#" className="transition hover:text-orange">Privacy Policy</a>
            <a href="#" className="transition hover:text-orange">Terms of Use</a>
            <a href="#" className="transition hover:text-orange">Sitemap</a>
          </span>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <div className="translate-y-[28%] whitespace-nowrap text-center font-serif text-[clamp(70px,16vw,220px)] font-semibold leading-none tracking-tight text-white/[0.04]">
          IndiaHomez
        </div>
      </div>
    </footer>
  );
}
