import CTA from "@/components/home/CTA";
import FeaturedCards from "@/components/home/FeaturedCards";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import Image from "next/image";

export default function Home() {
  return (
     <>
      <Hero />
      <FeaturedCards />
      <HowItWorks />
      <CTA />
    </>
  );
}
