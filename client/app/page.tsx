import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { 
  HeroSection, 
  FeaturesSection, 
  StatsSection, 
  BenefitsSection, 
  CTASection 
} from "@/components/home";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F5]">
      <Header />
      
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <BenefitsSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
