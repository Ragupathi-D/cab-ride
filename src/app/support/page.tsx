import {
  Header,
  ConfirmationSection,
  WhatsAppButton,
  CallSchedulingCards,
  FloatingImages,
  Footer
} from "@/components/sections";

export default function SupportPage() {
  return (
    <div className="min-h-screen md:h-screen flex flex-col relative md:overflow-hidden" style={{ backgroundColor: '#F4F5FB' }}>
      <Header />
      <FloatingImages />
      
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 lg:px-10 py-4 sm:py-6 md:py-0 lg:py-1 min-h-0 relative z-10 md:overflow-hidden">
        <div className="max-w-6xl mx-auto w-full">
          <ConfirmationSection />
          <div className="mt-4 sm:mt-6 md:mt-6 lg:mt-8">
            <WhatsAppButton />
          </div>
          <div className="mt-6 sm:mt-8 md:mt-10 lg:mt-12">
            <CallSchedulingCards />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

