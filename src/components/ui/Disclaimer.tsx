export function RateDisclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-ink-faint ${className}`}>
      Rates are indicative and may differ from rates offered by banks, payment providers,
      cards, or exchange services.
    </p>
  );
}
