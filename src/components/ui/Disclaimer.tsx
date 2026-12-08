export function RateDisclaimer({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`text-xs leading-relaxed ${
        dark ? "text-on-dark-muted" : "text-ink-subtle"
      } ${className}`}
    >
      Indicative mid-market reference rates for informational use only. Actual bank, card,
      remittance, or cash-exchange rates include provider spreads and fees and are not
      guaranteed.
    </p>
  );
}
