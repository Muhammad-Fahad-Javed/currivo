"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}

export function Reveal({
  children,
  delay = 0,
  y = 14,
  className = "",
  id,
  style,
}: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div id={id} style={style} className={className}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      id={id}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = "",
  stagger = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smoothly interpolates numeric conversion/calculator values on transform-safe
 * frame updates without shifting layout. Respects prefers-reduced-motion.
 */
export function AnimatedNumber({
  value,
  format,
}: {
  value: number;
  format: (n: number) => string;
}) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    if (reduce || !Number.isFinite(value) || !Number.isFinite(prevRef.current)) {
      prevRef.current = value;
      setDisplay(value);
      return;
    }

    const startVal = prevRef.current;
    const endVal = value;
    if (startVal === endVal) return;

    const duration = 260;
    const startTime = performance.now();
    let raf = 0;

    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(startVal + (endVal - startVal) * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        prevRef.current = endVal;
      }
    }

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      prevRef.current = endVal;
    };
  }, [value, reduce]);

  return <span className="tabular">{format(display)}</span>;
}

/**
 * Subtle monochrome animated global exchange-rate network backdrop for the
 * dark hero section. Automatically pauses when offscreen or under reduced-motion.
 */
export function HeroNetworkGraphic() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const active = !reduce && inView;

  const nodes = [
    { x: 90, y: 120, code: "USD" },
    { x: 260, y: 70, code: "EUR" },
    { x: 350, y: 155, code: "GBP" },
    { x: 520, y: 210, code: "PKR" },
    { x: 205, y: 270, code: "BRL" },
    { x: 630, y: 120, code: "JPY" },
  ];

  const arcs = [
    "M 90 120 Q 175 40 260 70",
    "M 90 120 Q 140 220 205 270",
    "M 260 70 Q 400 95 520 210",
    "M 350 155 Q 435 150 520 210",
    "M 90 120 Q 330 20 630 120",
    "M 205 270 Q 360 270 520 210",
  ];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-35"
    >
      <svg
        viewBox="0 0 720 360"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="hero-fade" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g stroke="#262626" strokeWidth="0.75">
          <line x1="0" y1="90" x2="720" y2="90" />
          <line x1="0" y1="180" x2="720" y2="180" />
          <line x1="0" y1="270" x2="720" y2="270" />
          <line x1="180" y1="0" x2="180" y2="360" />
          <line x1="360" y1="0" x2="360" y2="360" />
          <line x1="540" y1="0" x2="540" y2="360" />
        </g>

        <circle cx="360" cy="180" r="220" fill="url(#hero-fade)" />

        {arcs.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="#525252"
            strokeWidth="1"
            strokeDasharray="4 5"
            initial={active ? { pathLength: 0, opacity: 0.2 } : { pathLength: 1, opacity: 0.45 }}
            animate={active ? { pathLength: 1, opacity: 0.6 } : undefined}
            transition={{ duration: 1.4, delay: i * 0.14, ease: EASE }}
          />
        ))}

        {nodes.map((node, i) => (
          <g key={node.code} transform={`translate(${node.x}, ${node.y})`}>
            <motion.circle
              r="14"
              fill="#000000"
              stroke="#404040"
              strokeWidth="1"
              animate={
                active
                  ? { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }
                  : undefined
              }
              transition={{
                duration: 4.2,
                delay: i * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fill="#a3a3a3"
              fontSize="8.5"
              fontFamily="var(--font-mono)"
              letterSpacing="0.08em"
            >
              {node.code}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
