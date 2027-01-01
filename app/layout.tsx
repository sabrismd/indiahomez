import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Preloader from "@/components/ui/Preloader";
import Concierge from "@/components/ai/Concierge";
import { AuthProvider } from "@/lib/auth";
import { SITE } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: {
    default: `${SITE.name} — Premium Real Estate in India | Buy, Sell & Rent Homes`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  icons: { icon: `${SITE.basePath}/images/favicon.png` },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — Premium Real Estate in India`,
    description: SITE.description,
    url: `https://${SITE.domain}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#001C66",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="noise-overlay">
        <Theme theme={themes[defaultThemeSlug]}>
          <AuthProvider>
            <Preloader />
            <SmoothScroll>
              <ScrollProgress />
              <Header />
              <main>{children}</main>
              <Footer />
            </SmoothScroll>
            <Concierge />
            <Cursor />
          </AuthProvider>
        </Theme>
      </body>
    </html>
  );
}
