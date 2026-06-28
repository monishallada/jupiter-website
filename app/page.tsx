import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import Workforce from "@/components/Workforce";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Market from "@/components/Market";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Problem />
      <HowItWorks />
      <Workforce />
      <Features />
      <Pricing />
      <Market />
      <CTA />
      <Footer />
    </main>
  );
}
