import { Navbar } from "@/components/Navbar";
import { HeroAndTelemetry } from "@/components/HeroAndTelemetry";
import { GameModesSection } from "@/components/GameModesSection";
import { WhyMcOrbitSection } from "@/components/WhyMcOrbitSection";
import { GallerySection } from "@/components/GallerySection";
import { HowToJoinSection } from "@/components/HowToJoinSection";
import { DiscordSection } from "@/components/DiscordSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroAndTelemetry />
        <GameModesSection />
        <WhyMcOrbitSection />
        <GallerySection />
        <HowToJoinSection />
        <DiscordSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
