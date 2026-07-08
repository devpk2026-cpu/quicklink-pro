import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import LiveDemo from "@/components/landing/LiveDemo";
import AdvancedFeatures from "@/components/landing/AdvanceFeature";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/layout/Footer";

export default function HomePage() {

  return (

    <>
      <Hero />

      <Features />

      <LiveDemo />

      <AdvancedFeatures />

      <HowItWorks />

    </>

  );

}