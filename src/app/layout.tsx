import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import NavigationDropdown from "@/components/NavigationDropdown";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Threadsail — Connect to your services",
  description:
    "One place to connect to IEP Mobile, Aegis, and more. Access all your Threadsail apps.",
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
