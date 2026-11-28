import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import { getGalleryImages } from "@/lib/cms";
import { SnapCarousel } from "@/components/ui/SnapCarousel";

const MAX_ON_HOMEPAGE = 12;

/**
 * Homepage preview of the gallery managed in /admin → Gallery (Firebase).
 * One swipeable row of photos; hidden until at least one photo is uploaded.
 */
export async function GalleryStrip() {
    const images = (await getGalleryImages()).slice(0, MAX_ON_HOMEPAGE);
    if (images.length === 0) return null;

    return (
        <section id="gallery" className="py-8 lg:py-10 bg-slate-50 border-t border-slate-200/60">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
                    <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#95c93d]">
                            <Images className="w-3.5 h-3.5" />
                            <span>Gallery</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#003451] tracking-tight">
                            Happy Pets, Real Visits
                        </h2>
                    </div>
                    <Link
                        href="/gallery"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003451] hover:text-[#2894ba] transition-colors"
                    >
                        <span>View full gallery</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Two photos per view on phones (half width each) */}
                <SnapCarousel ariaLabel="Gallery photos" itemClassName="w-[calc(50%-0.5rem)] sm:w-[220px] lg:w-[240px]">
                    {images.map((img, i) => (
                        <Link
                            key={img.mediaItemUrl}
                            href="/gallery"
                            className="block relative aspect-square rounded-2xl overflow-hidden bg-slate-200 group"
                        >
                            <Image
                                src={img.mediaItemUrl}
                                alt={img.altText || `DeePet Services gallery photo ${i + 1}`}
                                fill
                                sizes="(max-width: 640px) 50vw, 240px"
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </Link>
                    ))}
                </SnapCarousel>
            </div>
        </section>
    );
}
