"use client";

interface Point {
  date: string;
  rate: number;
}

export function RateLineChart({ points }: { points: Point[] }) {
  if (points.length < 2) {
    return <p className="text-sm text-ink-faint">Not enough data points to draw a chart.</p>;
  }

  const width = 640;
  const height = 220;
  const padding = 24;

  const values = points.map((p) => p.rate);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const coords = points.map((p, i) => {
    const x = padding + (i / (points.length - 1)) * (width - padding * 2);
    const y = height - padding - ((p.rate - min) / range) * (height - padding * 2);
    return { x, y, ...p };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(2)},${c.y.toFixed(2)}`).join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(2)},${height - padding} L${coords[0].x.toFixed(2)},${height - padding} Z`;

  const first = points[0].rate;
  const last = points[points.length - 1].rate;

  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        role="img"
        aria-label={`Line chart showing rate movement from ${points[0].date} to ${points[points.length - 1].date}`}
      >
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--color-line)" strokeWidth="1" />
        <path d={areaPath} fill="var(--color-emerald-tint)" opacity="0.7" />
        <path d={linePath} fill="none" stroke="var(--color-emerald-strong)" strokeWidth="2" />
        {[coords[0], coords[coords.length - 1]].map((c) => (
          <circle key={c.date} cx={c.x} cy={c.y} r="3" fill="var(--color-emerald-strong)" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between text-xs text-ink-faint">
        <span>{points[0].date}</span>
        <span className={last >= first ? "text-emerald-strong" : "text-rust"}>
          {points[points.length - 1].date}
        </span>
      </div>
    </div>
  );
}
