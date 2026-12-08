import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Currivo handles analytics, cookies, advertising, and contact form data.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-normal tracking-tight text-ink sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-ink-subtle">Last updated 2026.</p>

        <div className="mt-10 space-y-8">
          <Section title="Overview">
            <p>
              This policy explains what data Currivo collects, why, and the choices
              available to you. Currivo is designed to work without collecting more
              information than necessary to operate the site.
            </p>
          </Section>

          <Section title="Analytics">
            <p>
              If enabled, Currivo may use a privacy-conscious analytics service to
              understand aggregate usage — for example, which pages and tools are used most
              — via anonymous, non-identifying events such as a converter being used or a
              currency being selected. Analytics is only active when an analytics ID is
              configured for a given deployment; it is not hardcoded into the site.
            </p>
            <p>
              Currivo does not send the specific amounts you enter into a calculator to any
              analytics service.
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              Currivo does not set marketing or tracking cookies of its own. If analytics or
              advertising is enabled on a given deployment, those third-party services may
              set their own cookies as described in their respective privacy policies.
            </p>
          </Section>

          <Section title="Advertising (Google AdSense)">
            <p>
              Currivo is designed to be compatible with Google AdSense. If and when ads are
              enabled, Google and its partners may use cookies to serve ads based on a
              visitor&rsquo;s prior visits to this or other websites. You can opt out of
              personalized advertising through Google&rsquo;s Ads Settings, or through{" "}
              <a href="https://www.aboutads.info" className="text-ink underline underline-offset-4" rel="noopener noreferrer" target="_blank">
                www.aboutads.info
              </a>
              .
            </p>
          </Section>

          <Section title="Data collection">
            <p>
              Currivo does not require an account and does not store the amounts, currencies,
              or results you enter into any converter or calculator. That data stays in your
              browser session and is not transmitted to Currivo&rsquo;s servers beyond the request
              needed to fetch a current exchange rate.
            </p>
          </Section>

          <Section title="Contact form">
            <p>
              If you submit the contact form, your name, email address, and message are used
              solely to respond to your inquiry. They are not added to a marketing list, sold,
              or shared with third parties.
            </p>
          </Section>

          <Section title="Third-party services">
            <p>
              Currivo relies on third-party providers for exchange rate data. These requests
              are made from Currivo&rsquo;s own servers, not your browser, so your visit isn&rsquo;t
              exposed to those providers directly through normal use of the converter.
            </p>
          </Section>

          <Section title="Log data">
            <p>
              Like most websites, Currivo&rsquo;s hosting provider may automatically log standard
              technical information (such as IP address, browser type, and request
              timestamps) for security and operational purposes.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              Depending on where you live, you may have rights to access, correct, or delete
              personal data Currivo holds about you — primarily limited to contact form
              submissions. To exercise these rights, use the contact page. This policy
              describes Currivo&rsquo;s general practices and isn&rsquo;t a legal determination of
              compliance with any specific jurisdiction&rsquo;s privacy law.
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
