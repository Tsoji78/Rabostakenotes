import { Code, TrendingUp, Network, Shield } from "lucide-react";
import { Section } from "@/components/ui/Section";

interface AlgorithmTabProps {
  expandedSections: Record<string, boolean>;
  toggleSection: (section: string | number) => void;
}

export const AlgorithmTab = ({
  expandedSections,
  toggleSection,
}: AlgorithmTabProps) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <Section
        id="algo-staking"
        title="Staking Reward Calculation"
        icon={Code}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      >
        <div>{/* Solidity code example */}</div>
      </Section>

      <Section
        id="algo-prediction"
        title="Prediction Market AMM"
        icon={TrendingUp}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      >
        <div>{/* AMM algorithm code */}</div>
      </Section>

      <Section
        id="algo-oracle"
        title="Oracle Integration"
        icon={Network}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      >
        <div>{/* Chainlink oracle code */}</div>
      </Section>

      <Section
        id="algo-risk"
        title="Risk Management"
        icon={Shield}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      >
        <div>{/* Risk calculation formulas */}</div>
      </Section>
    </div>
  );
};