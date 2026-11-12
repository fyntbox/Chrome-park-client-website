import Hero from "@/components/sections/Hero";
import Welcome from "@/components/sections/Welcome";
import ResearchDomains from "@/components/sections/ResearchDomains";
import Stats from "@/components/sections/Stats";
import FeaturedPrograms from "@/components/sections/FeaturedPrograms";
import Timeline from "@/components/sections/Timeline";
import Partners from "@/components/sections/Partners";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <ResearchDomains />
      <Stats />
      <FeaturedPrograms />
      <Timeline />
      <Partners />
      <Testimonials />
      <CTA />
    </>
  );
}
