"use client";

import { useState } from "react";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { DeploymentTiers } from "@/components/DeploymentTiers";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { MigrationTimeline } from "@/components/MigrationTimeline";
import { Navbar } from "@/components/Navbar";
import { PainPointsSection } from "@/components/PainPointsSection";
import { QuoteFormSection } from "@/components/QuoteFormSection";
import { SolutionComparison } from "@/components/SolutionComparison";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

export default function HomePage() {
  const [selectedTier, setSelectedTier] = useState("");

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PainPointsSection />
        <SolutionComparison />
        <ArchitectureSection />
        <DeploymentTiers onSelectTier={setSelectedTier} />
        <MigrationTimeline />
        <FaqSection />
        <QuoteFormSection selectedTier={selectedTier} />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
