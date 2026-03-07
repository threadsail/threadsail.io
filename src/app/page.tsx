import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Threadsail brings your tools and teams together. Efficiency and simplicity in one place—fewer tools, clearer workflows, less friction.",
  openGraph: {
    title: "Threadsail — Efficiency and simplicity, in one place",
    description:
      "We strip away complexity so your team can focus on what matters. Fewer tools, clearer workflows, less friction.",
    type: "website",
  },
};

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80";
const EFFICIENCY_IMAGE =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80";
const SIMPLICITY_IMAGE =
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80";

export default function Home() {
  return (
    <article className="w-full">
      {/* Horizontal picture block — under header, above main (priority for LCP) */}
      <section className="mb-8 w-full overflow-hidden rounded-xl border border-[var(--border)]">
        <div className="relative h-32 w-full sm:h-36">
          <Image
            src={HERO_IMAGE}
            alt="Team collaboration and productivity"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* Hero */}
      <section className="mb-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          Built for how you work
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl md:text-5xl">
          Efficiency and simplicity, in one place
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-[var(--muted)]">
          We strip away complexity so your team can focus on what matters. Fewer tools, clearer workflows, less friction.
        </p>
      </section>

      {/* Efficiency — image + copy */}
      <section className="mb-20 grid gap-10 md:grid-cols-2 md:items-center md:gap-14">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Built for efficiency
          </h2>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            Automate repetitive work and cut down on context-switching. One platform, integrated workflows, and clear visibility so you spend less time managing tools and more time moving forward.
          </p>
        </div>
        <div className="order-1 relative overflow-hidden rounded-xl border border-[var(--border)] md:order-2 aspect-[5/4] sm:aspect-[5/4]">
          <Image
            src={EFFICIENCY_IMAGE}
            alt="Dashboard and analytics for efficient workflows"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* Simplicity — image + copy */}
      <section className="mb-20 grid gap-10 md:grid-cols-2 md:items-center md:gap-14">
        <div className="relative overflow-hidden rounded-xl border border-[var(--border)] aspect-[5/4] sm:aspect-[5/4]">
          <Image
            src={SIMPLICITY_IMAGE}
            alt="Simple, clear interface"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Designed for simplicity
          </h2>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            No clutter, no learning curve. Clean interfaces and sensible defaults get you up and running quickly. We keep the product simple so your work stays simple too.
          </p>
        </div>
      </section>

      {/* Closing statement */}
      <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-8 py-10 text-center">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">
          Less complexity. Better outcomes.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--muted)]">
          Threadsail brings your tools and teams together with a focus on efficiency and simplicity. Explore our apps from the menu above.
        </p>
      </section>

      {/* Support strip */}
      <section className="mt-16 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] px-8 py-8 dots-pattern">
        <div className="relative z-10">
          <p className="text-sm text-[var(--muted)]">
            Need assistance? Use the Info links at the bottom of the page.
          </p>
        </div>
      </section>
    </article>
  );
}
