"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { OverviewTab } from "@/components/tabs/OverviewTab";
import { ArchitectureTab } from "@/components/tabs/ArchitectureTab";
import { AlgorithmTab } from "@/components/tabs/AlgorithmTab";
import { UseCaseTab } from "@/components/tabs/UseCaseTab";
import { TABS } from "@/constants/data";

export const HybridStakingDocs = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleSection = (section: string | number) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 
                    text-slate-100 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <Header mounted={mounted} />
      <Navigation
        tabs={TABS}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mounted={mounted}
      />

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "architecture" && (
          <ArchitectureTab
            expandedSections={expandedSections}
            toggleSection={toggleSection}
          />
        )}
        {activeTab === "algorithm" && (
          <AlgorithmTab
            expandedSections={expandedSections}
            toggleSection={toggleSection}
          />
        )}
        {activeTab === "usecase" && <UseCaseTab />}
      </main>

      <Footer />
    </div>
  );
};