"use client";

import Link from "next/link";
import { Calendar, Home, FileHeart, ArrowRight, CheckCircle2 } from "lucide-react";
import { SnapCarousel } from "@/components/ui/SnapCarousel";

const STEPS = [
    {
        id: "01",
        title: "Book in 30 Seconds",
        subtitle: "Instant slot confirmation",
        description: "Pick your preferred date and time online or call us directly. We assign a licensed vet near you.",
        icon: Calendar,
        perk: "Zero prepayment needed"
    },
    {
        id: "02",
        title: "Licensed Vet Arrives Home",
        subtitle: "Fully equipped mobile kit",
        description: "Our doctor visits your home equipped with sterile diagnostic instruments, vitals monitors, and veterinary care essentials.",
        icon: Home,
        perk: "No clinic travel stress"
    },
    {
        id: "03",
        title: "Gentle Care & Health Report",
        subtitle: "Comprehensive diagnosis",
        description: "Thorough physical examination, required treatment or vaccination, followed by a digital health report & personalised care plan.",
        icon: FileHeart,
        perk: "Free follow-up support"
    }
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-10 lg:py-12 bg-white relative overflow-hidden">
            {/* Background ambient subtle gradient */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-50/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-6 space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#95c93d]">
                        <span className="w-2 h-2 rounded-full bg-[#bfe37f]" />
                        <span>How It Works</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#003451] leading-tight tracking-tight">
                        Simple steps to care for your lovely pet
                    </h2>

                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        No car rides, no crowded waiting rooms. Just three steps.
                    </p>
                </div>

                {/* Three steps: swipeable on phones, one row from tablet up */}
                <SnapCarousel
                    ariaLabel="How it works"
                    itemClassName="w-[82%] sm:w-[320px]"
                    gridFrom="md"
                    gridClassName="grid-cols-3 gap-4 lg:gap-6"
                >
                    {STEPS.map((step) => {
                        const IconComponent = step.icon;
                        return (
                            <article
                                key={step.id}
                                className="h-full relative p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-emerald-300/80 transition-all duration-300 group flex flex-col gap-3"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/70 text-[#003451] group-hover:bg-[#003451] group-hover:text-white group-hover:border-[#003451] flex items-center justify-center transition-all duration-300 shadow-xs">
                                        <IconComponent className="w-5 h-5" />
                                    </div>
                                    <span className="text-2xl font-black tracking-widest text-slate-200 font-mono">
                                        {step.id}
                                    </span>
                                </div>
                                <h3 className="text-lg font-serif font-bold text-[#003451] group-hover:text-[#2894ba] transition-colors">
                                    {step.title}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed flex-1">
                                    {step.description}
                                </p>
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full w-fit">
                                    <CheckCircle2 className="w-3 h-3" />
                                    {step.perk}
                                </span>
                            </article>
                        );
                    })}
                </SnapCarousel>

                {/* CTA */}
                <div className="pt-5 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="/#hero-book"
                        className="inline-flex items-center gap-2 bg-[#003451] hover:bg-[#133d39] text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all"
                    >
                        <span>Book a Visit Now</span>
                        <ArrowRight className="w-4 h-4 text-[#bfe37f]" />
                    </Link>
                    <span className="text-xs text-slate-500 font-medium">
                        Fast booking • Home visit from ₹199*
                    </span>
                </div>
            </div>
        </section>
    );
}
