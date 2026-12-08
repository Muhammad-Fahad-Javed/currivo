"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { formatRate } from "@/lib/currency/format";

interface Point {
  date: string;
  rate: number;
}

export function RateLineChart({
  points,
  base,
  quote,
}: {
  points: Point[];
  base?: string;
  quote?: string;
}) {
  const reduce = useReducedMotion();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (points.length < 2) {
    return <p className="text-sm text-ink-subtle">Not enough data points to draw a chart.</p>;
  }

  const width = 680;
  const height = 250;
  const padLeft = 12;
  const padRight = 12;
  const padTop = 20;
  const padBottom = 26;

  const values = points.map((p) => p.rate);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const coords = points.map((p, i) => {
    const x =
      padLeft + (i / (points.length - 1)) * (width - padLeft - padRight);
    const y =
      height -
      padBottom -
      ((p.rate - min) / range) * (height - padTop - padBottom);
    return { x, y, ...p };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(2)},${c.y.toFixed(2)}`)
    .join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(2)},${
    height - padBottom
  } L${coords[0].x.toFixed(2)},${height - padBottom} Z`;

  const first = points[0].rate;
  const last = points[points.length - 1].rate;
  const isUp = last >= first;
  const activeCoord = hoverIdx !== null ? coords[hoverIdx] : null;

  function handlePointerMove(clientX: number, svgEl: SVGSVGElement | null) {
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * width;
    let closest = 0;
    let bestDist = Infinity;
    for (let i = 0; i < coords.length; i++) {
      const dist = Math.abs(coords[i].x - relX);
      if (dist < bestDist) {
        bestDist = dist;
        closest = i;
      }
    }
    setHoverIdx(closest);
  }

  return (
    <div className="relative">
      <div className="mb-2 flex items-center justify-between text-xs font-mono tabular text-ink-secondary">
        <span>
          {activeCoord
            ? `${activeCoord.date}: ${formatRate(activeCoord.rate)}${quote ? ` ${quote}` : ""}`
            : `Range: ${formatRate(min)} – ${formatRate(max)}${quote ? ` ${quote}` : ""}`}
        </span>
        {base && quote && (
          <span className={isUp ? "text-positive" : "text-negative"}>
            {isUp ? "▲" : "▼"} 1 {base} = {formatRate(last)} {quote}
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full touch-pan-y select-none"
        role="img"
        aria-label={`Exchange rate chart from ${points[0].date} to ${points[points.length - 1].date}`}
        onMouseMove={(e) => handlePointerMove(e.clientX, e.currentTarget)}
        onTouchMove={(e) => {
          if (e.touches[0]) handlePointerMove(e.touches[0].clientX, e.currentTarget);
        }}
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id="mono-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#111111" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#111111" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Subtle horizontal reference lines */}
        {[0, 0.5, 1].map((t) => {
          const y = padTop + t * (height - padTop - padBottom);
          return (
            <line
              key={t}
              x1={padLeft}
              y1={y}
              x2={width - padRight}
              y2={y}
              stroke="#E8E8E8"
              strokeWidth="1"
              strokeDasharray={t === 1 ? undefined : "3 4"}
            />
          );
        })}

        <path d={areaPath} fill="url(#mono-area)" />

        <motion.path
          d={linePath}
          fill="none"
          stroke="#111111"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Endpoints */}
        <circle cx={coords[0].x} cy={coords[0].y} r="3" fill="#707070" />
        <circle
          cx={coords[coords.length - 1].x}
          cy={coords[coords.length - 1].y}
          r="3.5"
          fill={isUp ? "#15803d" : "#b91c1c"}
        />

        {/* Interactive scrubber */}
        {activeCoord && (
          <g>
            <line
              x1={activeCoord.x}
              y1={padTop}
              x2={activeCoord.x}
              y2={height - padBottom}
              stroke="#111111"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle
              cx={activeCoord.x}
              cy={activeCoord.y}
              r="5"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="2"
            />
          </g>
        )}
      </svg>

      <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] tabular text-ink-subtle">
        <span>{points[0].date}</span>
        <span>{points[Math.floor(points.length / 2)].date}</span>
        <span>{points[points.length - 1].date}</span>
      </div>
    </div>
  );
}
