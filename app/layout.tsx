import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Life Insurance in Dayton, OH | No-Exam Coverage | Antwan Lawrence",
  description:
    "Independent Dayton life insurance agent Antwan Lawrence shops 30+ companies for term, whole life, final expense & mortgage protection — no medical exam, covered in about 10 minutes. Free quote.",
  openGraph: {
    title: "Life Insurance in Dayton, OH | Antwan Lawrence",
    description:
      "No-exam life insurance for Dayton families. One independent agent, 30+ companies, the right coverage at the right price.",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  name: "Lawrence Insurance 937 — Antwan Lawrence",
  description:
    "Independent life insurance agent serving Dayton, OH and the 937 area. Term life, whole life, final expense, mortgage protection and IUL from 30+ carriers — no medical exam for most policies.",
  areaServed: ["Dayton", "Kettering", "Beavercreek", "Centerville", "Huber Heights", "Springfield", "Miamisburg", "Vandalia", "Fairborn", "Xenia"],
  address: { "@type": "PostalAddress", addressLocality: "Dayton", addressRegion: "OH", addressCountry: "US" },
  telephone: "+1-937-554-7159",
  email: "lawrenceinsurance937@gmail.com",
  url: "https://lawrenceinsurance937.com",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`theme-warm ${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('ali-theme')||'warm';var e=document.documentElement;e.classList.remove('theme-warm','theme-blue');e.classList.add('theme-'+t)}catch(e){}",
          }}
        />
      </head>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <ThemeToggle />
      </body>
    </html>
  );
}
