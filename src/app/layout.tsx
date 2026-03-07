import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import NavigationDropdown from "@/components/NavigationDropdown";
import JsonLd from "@/components/JsonLd";
import PrefetchRoutes from "@/components/PrefetchRoutes";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Threadsail",
    "IEP Mobile",
    "Aegis",
    "education software",
    "classroom schedule",
    "school apps",
    "team productivity",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/threadsail-logo.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/threadsail-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: SITE_URL },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <JsonLd />
        <PrefetchRoutes />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);})();`,
          }}
        />
        <div className="flex min-h-screen flex-col">
          <Header />

          <main className="mx-auto flex w-full max-w-5xl flex-1 px-6 py-10">
            {children}
          </main>

          <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface)]">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-3 px-6 py-5">
              <NavigationDropdown
                label="Info"
                items={[
                  { label: "About", href: "/info/about" },
                  { label: "Contact", href: "/info/contact" },
                  { label: "Support", href: "/info/support" },
                ]}
              />
              <p className="text-center text-sm text-[var(--muted)]">
                © {new Date().getFullYear()} Threadsail. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
