import { MapPin, Navigation } from "lucide-react";
import { SITE } from "@/lib/site";

export default function MapEmbed() {
  const query = encodeURIComponent(SITE.mapQuery);
  const embedSrc = `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${query}`;

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-line shadow-sm">
      <iframe
        title={`IndiaHomez office map — ${SITE.mapQuery}`}
        src={embedSrc}
        className="h-[420px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/15 to-transparent" />
      <div className="absolute bottom-5 left-5 max-w-[320px] rounded-xl bg-white/95 p-5 shadow-lg backdrop-blur">
        <div className="mb-1.5 flex items-center gap-2">
          <MapPin size={17} className="text-orange" />
          <b className="text-[14px] text-ink">IndiaHomez — Head Office</b>
        </div>
        <p className="text-[13px] leading-relaxed text-body">
          {SITE.addressLines.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
          <span className="mt-1 block font-semibold text-muted">LM: {SITE.landmark}</span>
        </p>
        <a
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-4 !px-5 !py-2.5 !text-[12px]"
        >
          <Navigation size={14} /> Get Directions
        </a>
      </div>
    </div>
  );
}
