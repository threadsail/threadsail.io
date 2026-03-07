"use client";

import Link from "next/link";
import ThemeSwitch from "./ThemeSwitch";

export default function Header() {
  return (
    <header className="site-header sticky top-0 z-50 border-b-0 shadow-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <img
              src="/threadsail-logo.png"
              alt="Threadsail"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <span className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Threadsail
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-x-1 gap-y-1">
            <Link
              href="/apps/aegis"
              className="rounded px-3 py-2 text-sm font-medium text-[#7f1d1d] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)] dark:text-[#b91c1c] dark:hover:text-[var(--accent)]"
            >
              Aegis
            </Link>
            <Link
              href="/apps/harbor"
              className="rounded px-3 py-2 text-sm font-medium text-[#7f1d1d] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)] dark:text-[#b91c1c] dark:hover:text-[var(--accent)]"
            >
              Harbor
            </Link>
            <Link
              href="/apps/iep-mobile"
              className="rounded px-3 py-2 text-sm font-medium text-[#7f1d1d] transition-colors hover:bg-[var(--surface-elevated)] hover:text-[var(--accent)] dark:text-[#b91c1c] dark:hover:text-[var(--accent)]"
            >
              IEP Mobile
            </Link>
          </nav>
        </div>
        <ThemeSwitch />
      </div>
      <div className="h-1 w-full bg-[var(--accent)]" aria-hidden />
    </header>
  );
}
