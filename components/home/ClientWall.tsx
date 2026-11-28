"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { CmsRecentBooking } from "@/lib/cms/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-11-26" → "26 Nov" (the real booking date, never a made-up "4m ago"). */
function formatDate(date: string): string {
    const [, m, d] = date.split("-").map(Number);
    return m && d ? `${d} ${MONTHS[m - 1]}` : "";
}

export function ClientWall({ bookings }: { bookings: CmsRecentBooking[] }) {
    // Repeat the list so the scrolling strip is always full, then double it for a seamless loop.
    const base: CmsRecentBooking[] = [];
    while (base.length < 8) base.push(...bookings);
    const loop = [...base, ...base];

    return (
        <section aria-label="Recent bookings" className="bg-slate-50 py-3 overflow-hidden border-y border-slate-200/60">
            <div className="flex items-center">
                {/* Fixed label with its own space; the cards scroll only to its right */}
                <span className="hidden md:inline-flex shrink-0 items-center self-stretch pl-5 pr-4 mr-1 border-r border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Recent bookings
                </span>
                <div className="relative flex-1 min-w-0 overflow-hidden">
                {/* Gradient edge masks */}
                <div className="absolute left-0 top-0 bottom-0 w-10 md:w-16 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-50%" }}
                    transition={{ duration: Math.max(25, base.length * 7), repeat: Infinity, ease: "linear" }}
                    className="flex gap-3 items-center whitespace-nowrap pl-4"
                >
                    {loop.map((item, idx) => (
                        <div
                            key={`${item.id}-${idx}`}
                            className="inline-flex items-center gap-2.5 bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-xs"
                        >
                            <div className="w-7 h-7 rounded-full bg-[#003451] text-[#bfe37f] text-xs font-bold flex items-center justify-center shrink-0">
                                {item.name.charAt(0).toUpperCase()}
                            </div>

                            <div className="text-xs leading-tight flex items-center gap-2">
                                <span className="font-bold text-[#003451]">{item.name}</span>
                                <span className="text-slate-300">•</span>
                                <span className="text-slate-600 font-medium">
                                    {item.service}
                                    {item.pet ? ` (${item.pet})` : ""}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                                    <MapPin className="w-2.5 h-2.5" />
                                    {item.area}
                                </span>
                                <span className="text-slate-400 text-[10px]">{formatDate(item.date)}</span>
                            </div>
                        </div>
                    ))}
                </motion.div>
                </div>
            </div>
        </section>
    );
}
