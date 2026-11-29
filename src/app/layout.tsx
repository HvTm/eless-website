import type { Metadata, Viewport } from "next";
import { Noto_Kufi_Arabic, Space_Grotesk, Unbounded } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const kufi = Noto_Kufi_Arabic({
  variable: "--font-kufi",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

/** Geometric numerals for the number design system (phones, indices, stats). */
const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

const title = `${SITE.name} | ${SITE.slogan}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "ELESS",
    "تصميم مواقع",
    "تطوير تطبيقات",
    "متاجر إلكترونية",
    "أنظمة إدارة",
    "تحول رقمي",
    "شركة برمجة",
    "العراق",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_IQ",
    siteName: SITE.name,
    title,
    description: SITE.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#4A0D14",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  telephone: ["+9647727699473", "+9647825822861"],
  areaServed: "IQ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${kufi.variable} ${grotesk.variable} ${unbounded.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
