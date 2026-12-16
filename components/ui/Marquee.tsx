import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: React.ReactNode;
  className?: string;
  duration?: number;
};

/** Infinite, seamless marquee. Content is duplicated once; track slides -50%. */
export default function Marquee({ children, className, duration = 32 }: MarqueeProps) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className="animate-marquee flex w-max items-center gap-16"
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="flex items-center gap-16">{children}</div>
        <div className="flex items-center gap-16" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
