import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Threadsail team. We're here to help with your questions and support needs.",
};

export default function ContactPage() {
  return (
    <article className="space-y-4">
      <h1 className="text-3xl font-semibold">Contact Us</h1>
      <p className="text-[var(--muted)]">
        Get in touch with our team.
      </p>
    </article>
  );
}
