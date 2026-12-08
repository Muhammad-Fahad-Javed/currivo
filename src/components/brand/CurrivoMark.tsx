export function CurrivoSymbol({
  size = 22,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18.36 6.64A8.5 8.5 0 1 0 18.36 17.36"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M11 9.5H19.5M19.5 9.5L17 7M13 14.5H4.5M4.5 14.5L7 17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CurrivoWordmark({
  dark = false,
}: {
  dark?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <CurrivoSymbol
        size={22}
        className={dark ? "text-on-dark" : "text-ink"}
      />
      <span className="text-[17px] tracking-[-0.02em]">
        <span className={`font-semibold ${dark ? "text-on-dark" : "text-ink"}`}>
          Currivo
        </span>{" "}
        <span className={`font-normal ${dark ? "text-on-dark-muted" : "text-ink-secondary"}`}>
          Exchange
        </span>
      </span>
    </span>
  );
}
