import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms governing use of Currivo's website and tools.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-ink-subtle">Last updated 2026.</p>

        <div className="mt-10 space-y-8">
          <Section title="Acceptance of terms">
            <p>By using Currivo, you agree to these terms. If you don&rsquo;t agree, please don&rsquo;t use the site.</p>
          </Section>

          <Section title="Website usage">
            <p>
              Currivo provides currency conversion tools and educational content for
              informational purposes. You may use the site for personal or business reference,
              but may not scrape, republish, or resell Currivo&rsquo;s data or content at scale
              without permission.
            </p>
          </Section>

          <Section title="Accuracy limitations">
            <p>
              Currivo sources exchange rate data from third-party providers and makes no
              guarantee of accuracy, completeness, or timeliness. Rates shown are indicative
              and may differ from those offered by banks, card networks, or transfer
              providers. Do not rely on Currivo as the sole basis for a financial decision.
            </p>
          </Section>

          <Section title="External services">
            <p>
              Currivo links to and relies on third-party services (including exchange rate
              data providers and, where enabled, analytics and advertising services). Currivo
              is not responsible for the content, accuracy, or practices of those third
              parties.
            </p>
          </Section>

          <Section title="Intellectual property">
            <p>
              The Currivo name, design, and original written content are the property of
              Currivo. Exchange rate data itself is sourced from third-party providers under
              their respective terms.
            </p>
          </Section>

          <Section title="Acceptable use">
            <p>
              You agree not to use Currivo to violate any law, attempt to disrupt the
              service, or misrepresent data obtained from the site as official, guaranteed,
              or real-time market pricing.
            </p>
          </Section>

          <Section title="Liability limitations">
            <p>
              Currivo is provided &ldquo;as is&rdquo; without warranties of any kind. To the fullest
              extent permitted by law, Currivo and its operators are not liable for any loss
              or damage arising from reliance on information provided by the site, including
              financial loss resulting from a discrepancy between a displayed rate and a rate
              actually offered elsewhere.
            </p>
          </Section>

          <Section title="Changes to service">
            <p>
              Currivo may modify, suspend, or discontinue any part of the site or these terms
              at any time. Continued use after changes take effect constitutes acceptance of
              the updated terms.
            </p>
          </Section>
        </div>
      </div>
    </Container>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl text-ink">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-ink-secondary">{children}</div>
    </section>
  );
}
