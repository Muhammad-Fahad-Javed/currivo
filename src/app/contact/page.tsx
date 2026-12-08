import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Currivo with questions, corrections, or feedback.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-secondary">Company</p>
        <h1 className="mt-2.5 font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">
          Contact
        </h1>
        <p className="mt-3 text-ink-secondary leading-relaxed">
          Spotted an error, have a suggestion, or want to ask something about a rate or tool?
          Send a message below.
        </p>

        <div className="mt-8">
          <ContactForm />
        </div>
      </div>
    </Container>
  );
}
