import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// One expressive grotesque superfamily for both display and text — heavy and
// tightly tracked for headlines, regular for body. Matches the bold editorial
// reference far better than a serif/sans split.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const description =
  "Abhigna Sharma Akkipeddi is a data scientist working where statistics meets the P&L — churn, uplift and response modeling, and agentic AI pipelines. M.S. Business Analytics, UC San Diego.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.shortName} — Data Scientist`,
    template: `%s · ${profile.shortName}`,
  },
  description,
  keywords: [
    "Abhigna Akkipeddi",
    "Data Scientist",
    "Machine Learning",
    "Churn modeling",
    "Uplift modeling",
    "Agentic AI",
    "UC San Diego Business Analytics",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${profile.shortName} — Data Scientist`,
    description,
    siteName: profile.shortName,
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `${profile.shortName}, Data Scientist` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.shortName} — Data Scientist`,
    description,
    images: ["/opengraph-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a09",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Mark JS as available before paint so scroll-reveal content is
            hidden only when it can actually be animated in (no-JS shows all). */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
