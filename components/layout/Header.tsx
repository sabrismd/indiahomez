"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";
import { useAuth } from "@/lib/auth";
import Magnetic from "@/components/ui/Magnetic";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/partner", label: "For Business" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const [lastY, setLastY] = useState(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 12);
    if (y > 240 && y > lastY + 4) setHidden(true);
    else if (y < lastY - 4 || y < 240) setHidden(false);
    setLastY(y);
  });

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <motion.header
      animate={{ y: hidden && !open ? "-102%" : "0%" }}
      transition={{ duration: 0.45, ease: EASE }}
      className={cn(
        "fixed inset-x-0 top-0 z-[100] border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-white/90 shadow-[0_1px_2px_rgba(0,28,102,.05),0_2px_8px_rgba(0,28,102,.05)] backdrop-blur-xl"
          : "border-transparent bg-white/60 backdrop-blur-md"
      )}
    >
      <div className="container-x flex h-[74px] items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="IndiaHomez home" onClick={() => setOpen(false)}>
          <Image src={`${SITE.basePath}/images/logo-horizontal.png`} alt="IndiaHomez" width={1467} height={333} priority className="h-10 w-auto md:h-11" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={cn("nav-link", isActive(l.href) && "active")}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <Link href="/dashboard" className="nav-link" aria-current={undefined}>
                Dashboard
              </Link>
              <span className="flex items-center gap-2 rounded-full bg-navy-050 py-1.5 pl-1.5 pr-4 text-[13px] font-bold text-navy">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-[12px] text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                {user.name.split(" ")[0]}
              </span>
              <button
                onClick={logout}
                aria-label="Log out"
                className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-navy-050 hover:text-navy"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="nav-link">Log In</Link>
              <Magnetic>
                <Link href="/signup" className="btn btn-accent !px-6 !py-2.5 !text-[13px]">
                  Sign Up <ArrowRight size={15} />
                </Link>
              </Magnetic>
            </>
          )}
        </div>

        <button
          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-md text-navy lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
            aria-label="Mobile"
          >
            <div className="container-x flex flex-col gap-1 py-5">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.35 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-md px-3 py-3 text-[16px] font-semibold text-body",
                      isActive(l.href) && "bg-navy-050 text-navy"
                    )}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              {user ? (
                <>
                  <motion.div initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.36, duration: 0.35 }}>
                    <Link
                      href="/dashboard"
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-md px-3 py-3 text-[16px] font-semibold text-body",
                        pathname.startsWith("/dashboard") && "bg-navy-050 text-navy"
                      )}
                    >
                      Dashboard ({user.name.split(" ")[0]})
                    </Link>
                  </motion.div>
                  <button
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                    className="mt-1 flex w-full items-center gap-2 rounded-md px-3 py-3 text-left text-[16px] font-semibold text-body"
                  >
                    <LogOut size={17} /> Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setOpen(false)} className="mt-2 block rounded-md px-3 py-3 text-[16px] font-semibold text-body">
                    Log In
                  </Link>
                  <Link href="/signup" onClick={() => setOpen(false)} className="btn btn-accent mt-1 w-full">
                    Sign Up <ArrowRight size={16} />
                  </Link>
                </>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
