import { Headset, Handshake, ShieldCheck, SlidersHorizontal, Sparkles } from "lucide-react";
import Marquee from "@/components/ui/Marquee";

const ITEMS = [
  { icon: ShieldCheck, title: "Verified", label: "Properties" },
  { icon: SlidersHorizontal, title: "Transparent", label: "Pricing" },
  { icon: Sparkles, title: "Expert", label: "Advisory" },
  { icon: Handshake, title: "Seamless", label: "Buying" },
  { icon: Headset, title: "Dedicated", label: "Support" },
];

export default function TrustMarquee() {
  return (
    <section className="bg-navy py-5 text-white/85">
      <Marquee duration={36}>
        {ITEMS.map(({ icon: Icon, title, label }) => (
          <div key={title} className="flex items-center gap-3 whitespace-nowrap text-[14px] font-semibold">
            <Icon size={19} className="text-orange" />
            <span><b className="font-serif text-[17px] font-semibold text-white">{title}</b> {label}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
