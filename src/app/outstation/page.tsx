import {
  Header
} from "@/components/sections";
import HeroSection from "@/components/sections/outstation/HeroSection";
import MakeYourTripSection from "@/components/sections/outstation/MakeYourTripSection";
import DownloadAppSection from "@/components/sections/outstation/DownloadAppSection";
import TestimonialsSection from "@/components/sections/outstation/TestimonialsSection";
import FeaturedPostsSection from "@/components/sections/outstation/FeaturedPostsSection";
import FAQSection from "@/components/sections/outstation/FAQSection";
import OutstationFooter from "@/components/sections/outstation/OutstationFooter";

export default function OutstationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Header />
      
      <main className="flex-1 w-full overflow-x-hidden bg-white">
        <HeroSection />
        <MakeYourTripSection />
        <DownloadAppSection />
        <TestimonialsSection />
        <FeaturedPostsSection />
        <FAQSection />
      </main>
      
      <OutstationFooter />
    </div>
  );
}

