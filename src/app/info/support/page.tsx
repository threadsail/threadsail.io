import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help and support from the Threadsail team. Find answers and reach our support team.",
};

export default function SupportPage() {
  return (
    <article className="space-y-4">
      <h1 className="text-3xl font-semibold">Support</h1>
      <p className="text-[var(--muted)]">
        Get help and support from our team.
      </p>
    </article>
  );
}
