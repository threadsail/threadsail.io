"use client";

import type { Service } from "@/app/services";

const accentStyles: Record<
  Service["accent"],
  { icon: string; iconBg: string; link: string; bar: string }
> = {
  red: {
    icon: "text-red-700 dark:text-red-400",
    iconBg: "bg-red-50 dark:bg-red-950/40",
    link: "text-[var(--accent)]",
    bar: "group-hover:border-l-red-500",
  },
  emerald: {
    icon: "text-emerald-700 dark:text-emerald-400",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/40",
    link: "text-[var(--accent)]",
    bar: "group-hover:border-l-emerald-500",
  },
  amber: {
    icon: "text-amber-700 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-950/40",
    link: "text-[var(--accent)]",
    bar: "group-hover:border-l-amber-500",
  },
  violet: {
    icon: "text-violet-700 dark:text-violet-400",
    iconBg: "bg-violet-50 dark:bg-violet-950/40",
    link: "text-[var(--accent)]",
    bar: "group-hover:border-l-violet-500",
  },
};

function ServiceIcon({ accent }: { accent: Service["accent"] }) {
  const style = accentStyles[accent];
  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${style.iconBg} ${style.icon}`}
    >
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
      </svg>
    </div>
  );
}

export default function ServiceCard({ service }: { service: Service }) {
  const style = accentStyles[service.accent];
  return (
    <a
      href={service.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex w-full items-center gap-6 rounded-xl border border-l-4 border-l-transparent border-[var(--border)] bg-[var(--surface)] px-6 py-5 shadow-sm transition-all duration-200 hover:border-[var(--muted)] hover:shadow-md sm:gap-8 sm:px-8 sm:py-6 ${style.bar}`}
    >
      <ServiceIcon accent={service.accent} />
      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          {service.name}
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
          {service.description}
        </p>
      </div>
      <span
        className={`hidden shrink-0 items-center gap-1 text-sm font-medium sm:inline-flex ${style.link} opacity-80 group-hover:opacity-100`}
      >
        Open
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </span>
    </a>
  );
}
