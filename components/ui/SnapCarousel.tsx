"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
    children: ReactNode;
    /** Width classes for each slide, e.g. "w-[80%] sm:w-[300px]". */
    itemClassName?: string;
    /** Breakpoint from which the slides turn into a normal grid instead. */
    gridFrom?: "md" | "lg" | null;
    /** Grid classes used from `gridFrom` upwards. */
    gridClassName?: string;
    ariaLabel?: string;
};

const GRID_HIDE = { md: "md:hidden", lg: "lg:hidden" } as const;
const GRID_SHOW = { md: "hidden md:grid", lg: "hidden lg:grid" } as const;

/**
 * Horizontal, swipeable strip with snap points, arrow buttons and dots.
 * Used to keep tall card lists to a single row so the homepage needs less scrolling.
 */
export function SnapCarousel({
    children,
    itemClassName = "w-[82%] sm:w-[320px]",
    gridFrom = null,
    gridClassName = "",
    ariaLabel,
}: Props) {
    const trackRef = useRef<HTMLDivElement>(null);
    const items = Children.toArray(children);
    const [active, setActive] = useState(0);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(items.length > 1);

    const update = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        setCanPrev(el.scrollLeft > 4);
        setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
        const slides = Array.from(el.children) as HTMLElement[];
        const center = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        slides.forEach((s, i) => {
            const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - center);
            if (d < bestDist) {
                bestDist = d;
                best = i;
            }
        });
        setActive(best);
    }, []);

    useEffect(() => {
        update();
        const el = trackRef.current;
        if (!el) return;
        el.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            el.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [update]);

    const goTo = (i: number) => {
        const el = trackRef.current;
        const slide = el?.children[i] as HTMLElement | undefined;
        if (!el || !slide) return;
        el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: "smooth" });
    };

    const carousel = (
        <div className={`relative ${gridFrom ? GRID_HIDE[gridFrom] : ""}`} aria-roledescription="carousel" aria-label={ariaLabel}>
            <div
                ref={trackRef}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                {items.map((child, i) => (
                    <div key={i} className={`shrink-0 snap-center ${itemClassName}`}>
                        {child}
                    </div>
                ))}
            </div>

            {items.length > 1 && (
                <div className="mt-3 flex items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={() => goTo(Math.max(0, active - 1))}
                        disabled={!canPrev}
                        aria-label="Previous"
                        className="w-8 h-8 rounded-full border border-slate-200 bg-white text-[#003451] flex items-center justify-center shadow-xs disabled:opacity-30 hover:bg-slate-50 transition"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <div className="flex gap-1.5">
                        {items.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => goTo(i)}
                                aria-label={`Go to slide ${i + 1}`}
                                className={`h-1.5 rounded-full transition-all ${i === active ? "w-5 bg-[#003451]" : "w-1.5 bg-slate-300"}`}
                            />
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={() => goTo(Math.min(items.length - 1, active + 1))}
                        disabled={!canNext}
                        aria-label="Next"
                        className="w-8 h-8 rounded-full border border-slate-200 bg-white text-[#003451] flex items-center justify-center shadow-xs disabled:opacity-30 hover:bg-slate-50 transition"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    );

    if (!gridFrom) return carousel;

    return (
        <>
            {carousel}
            <div className={`${GRID_SHOW[gridFrom]} ${gridClassName}`}>{children}</div>
        </>
    );
}
