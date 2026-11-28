import { Hero } from "@/components/home/Hero";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Services } from "@/components/home/Services";
import { WhyHomeVisit } from "@/components/home/WhyHomeVisit";
import { OfferBlock } from "@/components/home/OfferBlock";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChoose } from "@/components/home/WhyChoose";
import { BookingSection } from "@/components/home/BookingSection";
import { FAQ } from "@/components/home/FAQ";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";
import { RecentBookingsStrip } from "@/components/home/RecentBookingsStrip";
import { PetCareIntro } from "@/components/home/PetCareIntro";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { SeoHead } from "@/components/seo/SeoHead";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <SeoHead uri="home" />
      <Navbar />
      <Hero />
      <RecentBookingsStrip />
      <DoctorsSection />
      <HowItWorks />
      <Services />
      <WhyChoose />
      <WhyHomeVisit />
      <PetCareIntro />
      <OfferBlock />
      <Testimonials />
      <GalleryStrip />
      <BookingSection />
      <FAQ />
      <Footer />
      <MobileStickyCTA />
    </main>
  );
}
