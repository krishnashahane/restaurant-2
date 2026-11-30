import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { restaurant } from "@/lib/menu";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Fraunces({ variable: "--font-display", subsets: ["latin"], axes: ["opsz", "SOFT"] });
const sans = Inter({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${restaurant.name} · Biryani & Tandoor, Dehu Road`,
    template: `%s · ${restaurant.name}`,
  },
  description: `Order biryani, tandoori, kebabs, handi and more from ${restaurant.name}, Kiwale, Dehu Road, Pune. Dine-in, takeaway and delivery.`,
  openGraph: {
    title: `${restaurant.name} · Order Online`,
    description: "Dum biryani, tandoor and Mughlai food at Dehu Road, Pune. Browse the menu and order in seconds.",
    url: SITE_URL,
    siteName: restaurant.name,
    images: [{ url: "/menu/chicken-tandoori-biryani.webp", width: 640, height: 640 }],
    locale: "en_IN",
    type: "website",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#7a1f12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} antialiased`}>
      <body className="min-h-dvh bg-cream text-ink font-sans">{children}</body>
    </html>
  );
}
