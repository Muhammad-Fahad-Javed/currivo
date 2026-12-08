"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatPercent, formatRate, formatRelativeTime } from "@/lib/currency/format";

export interface ConversionCardItem {
  slug: string;
  base: string;
  quote: string;
  baseFlag: string;
  quoteFlag: string;
  rate: number | null;
  change7dPct: number | null;
  updatedAt: string | null;
}

const AUTOPLAY_INTERVAL_MS = 4200;

export function PopularConversionsCarousel({
  items,
  trustStatement = "Built for transparent currency clarity—grounded in verifiable reference data, never inflated claims.",
}: {
  items: ConversionCardItem[];
  trustStatement?: string;
}) {
  const canLoop = items.length >= 5;
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: canLoop,
    align: "start",
    slidesToScroll: 1,
    dragFree: false,
    containScroll: canLoop ? false : "trimSnaps",
    duration: reducedMotion ? 0 : 28,
  });

  const sectionRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(canLoop);
  const [canNext, setCanNext] = useState(canLoop || items.length > 1);
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [manualCooldownUntil, setManualCooldownUntil] = useState(0);

  const syncButtons = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const raf = requestAnimationFrame(syncButtons);
    const onPointerDown = () => setIsDragging(true);
    const onPointerUp = () => setIsDragging(false);
    const onSettle = () => setIsDragging(false);

    emblaApi.on("init", syncButtons);
    emblaApi.on("select", syncButtons);
    emblaApi.on("reInit", syncButtons);
    emblaApi.on("pointerDown", onPointerDown);
    emblaApi.on("pointerUp", onPointerUp);
    emblaApi.on("settle", onSettle);

    return () => {
      cancelAnimationFrame(raf);
      emblaApi.off("init", syncButtons);
      emblaApi.off("select", syncButtons);
      emblaApi.off("reInit", syncButtons);
      emblaApi.off("pointerDown", onPointerDown);
      emblaApi.off("pointerUp", onPointerUp);
      emblaApi.off("settle", onSettle);
    };
  }, [emblaApi, syncButtons]);

  // Pause when outside viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Pause when browser tab is hidden
  useEffect(() => {
    const onVis = () => setIsTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const scrollPrev = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
    setManualCooldownUntil(Date.now() + 6000);
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
    setManualCooldownUntil(Date.now() + 6000);
  }, [emblaApi]);

  // Automatic horizontal advancement
  useEffect(() => {
    if (
      !emblaApi ||
      reducedMotion ||
      !isVisible ||
      !isTabVisible ||
      isHovered ||
      isDragging ||
      isFocused ||
      items.length <= 1
    ) {
      return;
    }

    const id = window.setInterval(() => {
      if (Date.now() < manualCooldownUntil) return;
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else if (canLoop) {
        emblaApi.scrollTo(0);
      }
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [
    emblaApi,
    reducedMotion,
    isVisible,
    isTabVisible,
    isHovered,
    isDragging,
    isFocused,
    manualCooldownUntil,
    canLoop,
    items.length,
  ]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollNext();
    }
  }

  return (
    <div
      ref={sectionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Popular currency conversions"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsFocused(false);
        }
      }}
      className="grid grid-cols-1 gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:items-start"
    >
      {/* Left editorial column */}
      <div className="flex flex-col justify-between">
        <div>
          <h2 className="heading-section text-ink">
            Popular rates, at a glance
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
            Indicative mid-market reference rates for high-demand corridors across the US,
            Pakistan, Brazil, and Europe.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/rates"
              className="inline-flex items-center justify-center rounded-md bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black"
            >
              View all 36 currencies
            </Link>

            <div className="flex items-center gap-1.5" aria-label="Carousel controls">
              <button
                type="button"
                onClick={scrollPrev}
                disabled={!canPrev}
                aria-label="Previous currency pair"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface-elevated text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                disabled={!canNext}
                aria-label="Next currency pair"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface-elevated text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-4">
          <p className="text-xs leading-relaxed text-ink-secondary">
            &ldquo;{trustStatement}&rdquo;
          </p>
          <p className="mt-1.5 text-[11px] font-medium text-ink-subtle">
            Currivo Exchange Editorial &middot; Mid-market reference methodology
          </p>
        </div>
      </div>

      {/* Right elevated framed panel with Embla Viewport */}
      <div className="min-w-0 rounded-xl border border-border bg-surface-elevated p-4 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.18)] sm:p-5">
        <div
          ref={emblaRef}
          className="cursor-grab overflow-hidden select-none active:cursor-grabbing"
          style={{ touchAction: "pan-y pinch-zoom" }}
        >
          <div className="-ml-4 flex py-1">
            {items.map((item) => (
              <div
                key={item.slug}
                className="min-w-0 flex-[0_0_82%] pl-4 sm:flex-[0_0_48%]"
              >
                <Link
                  href={`/convert/${item.slug}`}
                  draggable={false}
                  onClick={(e) => {
                    if (isDragging) e.preventDefault();
                  }}
                  aria-label={`${item.base} to ${item.quote}: ${
                    item.rate !== null ? formatRate(item.rate) : "Unavailable"
                  }`}
                  className="group flex h-full flex-col justify-between rounded-lg border border-border bg-bg p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-ink-secondary">
                    <span className="font-mono font-medium text-ink">
                      <span aria-hidden="true" className="mr-1.5">
                        {item.baseFlag} {item.quoteFlag}
                      </span>
                      {item.base}/{item.quote}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-ink-subtle transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink"
                    >
                      →
                    </span>
                  </div>

                  <p className="mt-3 font-mono text-2xl font-medium tabular text-ink">
                    {item.rate !== null ? formatRate(item.rate) : "Unavailable"}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5 text-xs">
                    {item.change7dPct !== null ? (
                      <span
                        className={`font-mono font-medium tabular ${
                          item.change7dPct >= 0 ? "text-positive" : "text-negative"
                        }`}
                      >
                        7D {formatPercent(item.change7dPct)}
                      </span>
                    ) : (
                      <span className="text-ink-secondary">Mid-market</span>
                    )}
                    <span className="text-ink-subtle">
                      {item.updatedAt ? formatRelativeTime(item.updatedAt) : "—"}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
