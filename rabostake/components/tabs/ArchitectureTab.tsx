import { Network, Circle } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { ARCHITECTURE_LAYERS, FLOW_DESCRIPTIONS } from "@/constants/data";

interface ArchitectureTabProps {
  expandedSections: Record<string, boolean>;
  toggleSection: (section: string | number) => void;
}

export const ArchitectureTab = ({
  expandedSections,
  toggleSection,
}: ArchitectureTabProps) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <Section
        id="arch-overview"
        title="System Architecture"
        icon={Network}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
      >
        <div className="space-y-8">
          {/* Layer Cards */}
          {ARCHITECTURE_LAYERS.map((layer, idx) => (
            <div
              key={idx}
              className="bg-slate-800/40 p-6 border-l-4 border-amber-500/50"
            >
              <h4 className="text-xl font-light mb-4 text-amber-300 tracking-wide">
                {layer.title}
              </h4>
              <ul className="space-y-2">
                {layer.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-slate-300 font-light"
                  >
                    <Circle
                      className="text-amber-500 mt-1 flex-shrink-0"
                      size={12}
                      fill="currentColor"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Architecture Diagram */}
          <div className="bg-slate-950 p-6 border border-amber-500/30 overflow-x-auto">
            <pre className="text-amber-300 font-mono text-sm leading-relaxed whitespace-pre">
              {`┌─────────────────────────────────────────────────┐
│           User Interface (Web3 dApp)            │
├─────────────────────────────────────────────────┤
│  Wallet Connect  │  Portfolio  │  Market View   │
└──────────┬──────────────────────────────────────┘
           │
┌──────────▼──────────────────────────────────────┐
│          Smart Contract Layer                   │
├─────────────────────────────────────────────────┤
│  StakingPool.sol     │  PredictionMarket.sol    │
│  RewardDistributor   │  OracleConsumer.sol      │
│  GovernanceToken     │  TreasuryVault.sol       │
└──────────┬──────────────────────────────────────┘
           │
┌──────────▼──────────────────────────────────────┐
│       Oracle & Data Layer (Off-chain)           │
├─────────────────────────────────────────────────┤
│  Chainlink Nodes  │  Price Feeds  │  Validators │
└──────────┬──────────────────────────────────────┘
           │
┌──────────▼──────────────────────────────────────┐
│      External Data Sources                      │
├─────────────────────────────────────────────────┤
│  Stock Exchanges  │  Commodity APIs │  Forex    │
└─────────────────────────────────────────────────┘`}
            </pre>
          </div>

          {/* Flow Descriptions */}
          <div className="grid md:grid-cols-3 gap-4">
            {FLOW_DESCRIPTIONS.map((flow, idx) => (
              <div
                key={idx}
                className="bg-slate-900/60 p-5 border border-amber-500/20"
              >
                <h5 className="text-lg font-light mb-3 text-amber-400 tracking-wide">
                  {flow.title}
                </h5>
                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  {flow.flow}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
};