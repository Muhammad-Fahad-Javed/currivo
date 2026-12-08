export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
}) {
  const alignClass = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <p
          className={`text-xs font-medium ${
            dark ? "text-on-dark-muted" : "text-ink-secondary"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`heading-section ${eyebrow ? "mt-1.5" : ""} ${
          dark ? "text-on-dark" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-2.5 text-[15px] leading-relaxed ${
            dark ? "text-on-dark-muted" : "text-ink-secondary"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
