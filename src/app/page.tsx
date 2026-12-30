import { HeroSection } from "@/components/HeroSection";
import { KineticBand } from "@/components/KineticBand";
import { StyleWorldsSection } from "@/components/StyleWorldsSection";
import { CollectionShowcase } from "@/components/CollectionShowcase";
import { LookbookHotspots } from "@/components/LookbookHotspots";
import { BentoEditorial } from "@/components/BentoEditorial";
import { FabricLabSection } from "@/components/FabricLabSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <KineticBand />
      <StyleWorldsSection />
      <CollectionShowcase />
      <LookbookHotspots />
      <BentoEditorial />
      <FabricLabSection />
    </>
  );
}
