import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about Threadsail—our company, mission, and how we help teams work with efficiency and simplicity.",
};

export default function AboutPage() {
  return (
    <article className="space-y-4">
      <h1 className="text-3xl font-semibold">About Us</h1>
      <p className="text-[var(--muted)]">
        Learn more about our company and mission.
      </p>
    </article>
  );
}
