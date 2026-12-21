import About from "@/components/About";
import CTASection from "@/components/CTASection";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import StatsSection from "@/components/StatsSection";
import Testimonials from "@/components/Testimonials";
import Usp from "@/components/Usp";

export default function Home() {
  return (
  <div>
    <Hero/>
    <StatsSection/>
    <Usp/>
    <About/>
    <Services/>
    <Testimonials/>
    <FAQ/>
    <CTASection/>
  </div>
  );
}
