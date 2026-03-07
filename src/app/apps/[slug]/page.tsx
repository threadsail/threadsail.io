import { notFound } from "next/navigation";
import { services } from "@/app/services";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service)
    return { title: "App | Threadsail" };
  const title = `${service.name} | Threadsail`;
  const url = `${SITE_URL}/apps/${slug}`;
  return {
    title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: service.description,
      url,
      type: "website",
      images: [{ url: service.imageUrl, width: 1200, height: 630, alt: service.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: service.description,
      images: [service.imageUrl],
    },
  };
}

export default async function AppDescriptionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl">
      {/* Hero: back link + title + tagline with accent bar */}
      <header className="relative mb-10 pl-5">
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-[var(--accent)]" aria-hidden />
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
          {service.name}
        </h1>
        <p className="mt-2 text-lg text-[var(--muted)]">
          {service.description}
        </p>
        {service.tagline && (
          <p className="mt-3 text-sm font-medium text-[var(--accent)]">
            {service.tagline}
          </p>
        )}
      </header>

      {/* Hero image — large, rounded, subtle shadow */}
      <section className="mb-14 w-full overflow-hidden rounded-2xl border border-[var(--border)] shadow-lg">
        <div className="relative h-64 w-full sm:h-80">
          <img
            src={service.imageUrl}
            alt={`${service.name} — overview`}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/40 via-transparent to-transparent" aria-hidden />
        </div>
      </section>

      {/* Main description with creative divider */}
      <section className="mb-14">
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-[var(--border)]" aria-hidden />
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            Overview
          </span>
          <span className="h-px flex-1 bg-[var(--border)]" aria-hidden />
        </div>
        <h2 className="mt-6 text-xl font-semibold text-[var(--foreground)]">
          What {service.name} does
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-[var(--muted)]">
          {service.longDescription}
        </p>
      </section>

      {/* Quote block (if present) */}
      {service.quote && (
        <section className="mb-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-8 py-8 text-center">
          <p className="text-lg font-medium italic text-[var(--foreground)]">
            “{service.quote}”
          </p>
        </section>
      )}

      {/* Content sections: alternating image + text, or text-only */}
      {service.sections.map((section, index) =>
        section.imageUrl ? (
          <section
            key={section.heading}
            className="mb-14 grid gap-8 md:grid-cols-2 md:items-center md:gap-12"
          >
            <div className={index % 2 === 1 ? "md:order-2" : ""}>
              <div className="overflow-hidden rounded-xl border border-[var(--border)] shadow-md">
                <img
                  src={section.imageUrl}
                  alt={section.heading}
                  className="h-56 w-full object-cover object-center sm:h-64"
                />
              </div>
            </div>
            <div className={index % 2 === 1 ? "md:order-1" : ""}>
              <h3 className="text-lg font-semibold text-[var(--foreground)]">
                {section.heading}
              </h3>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">
                {section.body}
              </p>
            </div>
          </section>
        ) : (
          <section
            key={section.heading}
            className="mb-14 border-l-4 border-[var(--accent)] pl-6"
          >
            <h3 className="text-lg font-semibold text-[var(--foreground)]">
              {section.heading}
            </h3>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              {section.body}
            </p>
          </section>
        )
      )}

      {/* Second full-width picture block */}
      {service.imageUrl2 && (
        <section className="mb-14 w-full overflow-hidden rounded-2xl border-2 border-[var(--border)]">
          <div className="relative h-72 w-full sm:h-80">
            <img
              src={service.imageUrl2}
              alt={`${service.name} — feature highlight`}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </section>
      )}

      {/* Third picture block (optional) */}
      {service.imageUrl3 && (
        <section className="mb-14 grid gap-6 md:grid-cols-5 md:items-center">
          <div className="md:col-span-2 overflow-hidden rounded-xl border border-[var(--border)]">
            <img
              src={service.imageUrl3}
              alt={`${service.name} — scaling and plans`}
              className="h-48 w-full object-cover object-center sm:h-56"
            />
          </div>
          <div className="md:col-span-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              {service.name} is built to scale with you. Get started with a plan that fits your team or organization, and upgrade when you’re ready.
            </p>
          </div>
        </section>
      )}

      {/* Open app CTA — styled card */}
      <section className="mb-14 rounded-2xl border-2 border-[var(--accent)]/30 bg-[var(--surface)] p-8">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">
          Ready to use {service.name}?
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Open the app in a new tab to sign in or get started.
        </p>
        <a
          href={service.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white shadow-md transition-opacity hover:opacity-90"
        >
          Open {service.name}
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
      </section>

      {/* Pricing: 3-column visual */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8">
        <div className="mb-2 flex items-center gap-3">
          <span className="h-1 w-8 rounded-full bg-[var(--accent)]" aria-hidden />
          <h2 className="text-xl font-semibold text-[var(--foreground)]">
            Pricing
          </h2>
        </div>
        <p className="mb-8 text-sm text-[var(--muted)]">
          Choose the plan that fits your needs.
        </p>
        <div className="grid gap-5 sm:grid-cols-3">
          {service.pricing.map((tier, index) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-xl border p-6 ${
                index === 1
                  ? "border-[var(--accent)] bg-[var(--background)] shadow-md"
                  : "border-[var(--border)] bg-[var(--surface-elevated)]"
              }`}
            >
              <h3 className="text-base font-semibold text-[var(--foreground)]">
                {tier.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-2xl font-semibold text-[var(--foreground)]">
                  {tier.price}
                </span>
                <span className="text-sm text-[var(--muted)]">{tier.period}</span>
              </div>
              {tier.description && (
                <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                  {tier.description}
                </p>
              )}
              <ul className="mt-5 flex-1 space-y-2 border-t border-[var(--border)] pt-5">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-[var(--muted)]"
                  >
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 block w-full rounded-lg py-2.5 text-center text-sm font-medium transition-opacity hover:opacity-90 ${
                  index === 1
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--surface-elevated)]"
                }`}
              >
                Get started
              </a>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
