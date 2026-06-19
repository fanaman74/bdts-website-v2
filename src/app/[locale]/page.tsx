import { Hero } from "@/components/sections/home/Hero";
import { ServicePillars } from "@/components/sections/home/ServicePillars";
import { CampaignCards } from "@/components/sections/home/CampaignCards";
import { NewsSection } from "@/components/sections/home/NewsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicePillars />
      <CampaignCards />
      <NewsSection />
    </>
  );
}
