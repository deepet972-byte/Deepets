"use client";

import Image from "next/image";
import Link from "next/link";
import { Stethoscope, ShieldCheck } from "lucide-react";
import { SnapCarousel } from "@/components/ui/SnapCarousel";

interface Doctor {
    name: string;
    designation: string;
    image: string;
}

const DOCTORS: Doctor[] = [
    {
        name: "Dr. Deepak Malik",
        designation: "Senior Veterinary Surgeon & Consultant",
        image: "/drimages/DR1.jpeg",
    },
    {
        name: "Dr. Diksha Moun",
        designation: "Veterinary Physician & Home Care Specialist",
        image: "/drimages/DR2.jpeg",
    },
    {
        name: "Dr. Pooja Tarar",
        designation: "Consultant Veterinary Doctor & Diagnostics",
        image: "/drimages/DR3.jpeg",
    }
];

export function DoctorsSection() {
    return (
        <section id="our-doctors" className="py-10 lg:py-12 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
            {/* Ambient decorative blobs */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-[#bfe37f]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="container relative mx-auto px-4 md:px-6 z-10 max-w-6xl">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-6 space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/60 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        <span>Verified Veterinary Experts</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#003451] tracking-tight">
                        Meet Our Certified Doctors
                    </h2>

                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        Licensed, compassionate vets who bring hospital-grade care to your doorstep.
                    </p>
                </div>

                {/* Swipeable on phones/tablets, one row of three on desktop */}
                <SnapCarousel
                    ariaLabel="Our doctors"
                    itemClassName="w-[78%] sm:w-[300px]"
                    gridFrom="lg"
                    gridClassName="grid-cols-3 gap-6"
                >
                    {DOCTORS.map((doc) => (
                        <article
                            key={doc.name}
                            className="h-full bg-white rounded-3xl p-4 shadow-md shadow-slate-200/60 border border-slate-100 hover:shadow-xl hover:border-emerald-200/80 transition-all duration-300 flex flex-col group"
                        >
                            {/* Doctor Photo */}
                            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-3 bg-slate-100">
                                <Image
                                    src={doc.image}
                                    alt={`${doc.name} - ${doc.designation}`}
                                    fill
                                    sizes="(max-width: 1024px) 300px, 33vw"
                                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                                />
                            </div>

                            {/* Name & Designation */}
                            <div className="flex-1 mb-3 space-y-1.5">
                                <h3 className="text-xl font-serif font-bold text-[#003451] group-hover:text-[#2894ba] transition-colors">
                                    {doc.name}
                                </h3>
                                <p className="text-xs font-semibold text-[#133d39] tracking-wide bg-[#bfe37f]/25 px-2.5 py-1 rounded-lg w-fit">
                                    {doc.designation}
                                </p>
                            </div>

                            {/* Booking CTA */}
                            <Link
                                href="/#hero-book"
                                className="w-full py-2.5 px-4 bg-[#003451] hover:bg-[#133d39] text-white rounded-xl font-bold text-sm text-center shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                                <Stethoscope className="w-4 h-4 text-[#bfe37f]" />
                                <span>Book Consultation</span>
                            </Link>
                        </article>
                    ))}
                </SnapCarousel>

            </div>
        </section>
    );
}
