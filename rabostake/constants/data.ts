import {
  BookOpen,
  Code,
  Network,
  Briefcase,
  Lock,
  CheckCircle2,
  TrendingUp,
  Shield,
  Zap,
  AlertCircle,
} from "lucide-react";
import { Tab, Feature, UserJourneyStep, Layer, FlowDescription, UseCase } from "@/types";

export const TABS: Tab[] = [
  { id: "overview", label: "Overview", icon: BookOpen },
  { id: "architecture", label: "Architecture", icon: Network },
  { id: "algorithm", label: "Algorithm", icon: Code },
  { id: "usecase", label: "Use Cases", icon: Briefcase },
];

export const FEATURES: Feature[] = [
  {
    icon: Lock,
    title: "Tokenized Assets",
    desc: "Bet on stocks, commodities, and indices without direct ownership through synthetic derivatives",
    color: "amber",
  },
  {
    icon: CheckCircle2,
    title: "Automated Settlement",
    desc: "Smart contracts automatically distribute rewards based on oracle-verified outcomes",
    color: "emerald",
  },
  {
    icon: TrendingUp,
    title: "Dual Revenue Streams",
    desc: "Earn from both staking rewards and successful predictions simultaneously",
    color: "orange",
  },
];

export const USER_JOURNEY_STEPS: UserJourneyStep[] = [
  {
    step: 1,
    title: "Deposit & Stake",
    desc: "Lock 100 platform tokens ($100 value) into staking pool. Begins earning 8% APY.",
    color: "from-amber-500 to-orange-500",
  },
  {
    step: 2,
    title: "Place Prediction",
    desc: "Allocate 20% of stake to bet on 'NGX All-Share Index rises 5% next week' at 2:1 odds.",
    color: "from-orange-500 to-red-500",
  },
  {
    step: 3,
    title: "Oracle Resolution",
    desc: "After timeframe, Chainlink oracle fetches real market data and determines outcome.",
    color: "from-red-500 to-rose-500",
  },
  {
    step: 4,
    title: "Settlement",
    desc: "Winners receive original stake + profits (40 tokens) + accrued staking rewards. Losers have bet amount deducted.",
    color: "from-rose-500 to-pink-500",
  },
  {
    step: 5,
    title: "Withdraw",
    desc: "After lock-up period (7 days), unstake remaining balance with accumulated yields.",
    color: "from-pink-500 to-purple-500",
  },
];

export const STAKING_FEATURES = [
  "5-15% APY baseline rewards",
  "Provides liquidity to protocol",
  "Low risk, passive income",
  "Supports network operations",
];

export const BETTING_FEATURES = [
  "2-10x potential multipliers",
  "Predict asset price movements",
  "High risk, high reward",
  "Oracle-based settlement",
];

export const ARCHITECTURE_LAYERS: Layer[] = [
  {
    title: "Layer 1: Blockchain Infrastructure",
    items: [
      "Network: Ethereum Layer 2 (Polygon/Arbitrum) for low gas fees",
      "Consensus: Proof-of-Stake mechanism",
      "Token Standard: ERC-20 for platform tokens, ERC-1155 for position NFTs",
    ],
  },
  {
    title: "Layer 2: Smart Contract Layer",
    items: [
      "Staking Contracts: Handle deposits, lock-ups, and reward distribution",
      "Prediction Market Contracts: Manage bet creation, matching, and settlement",
      "Oracle Integration: Chainlink nodes for price feeds",
      "Treasury Contract: Protocol fee collection and distribution",
    ],
  },
  {
    title: "Layer 3: Application Layer",
    items: [
      "Web Interface: React-based dApp with Web3 wallet integration",
      "Mobile App: Native iOS/Android applications",
      "API Gateway: RESTful API for third-party integrations",
      "Analytics Dashboard: Real-time portfolio tracking",
    ],
  },
  {
    title: "Layer 4: Data & Oracle Layer",
    items: [
      "Price Oracles: Chainlink, Band Protocol for asset prices",
      "Market Data: Integration with stock exchanges (NGX, NYSE via APIs)",
      "Off-chain Storage: IPFS for metadata, The Graph for indexing",
    ],
  },
];

export const FLOW_DESCRIPTIONS: FlowDescription[] = [
  {
    title: "Staking Flow",
    flow: "User → Wallet Approval → StakingPool Contract → Mint Position NFT → Start Reward Accrual",
  },
  {
    title: "Betting Flow",
    flow: "User Creates Bet → Contract Locks Collateral → Oracle Request → Price Resolution → Automated Settlement → Reward Distribution",
  },
  {
    title: "Withdrawal Flow",
    flow: "User Request → Check Lock Period → Calculate Rewards → Burn Position NFT → Transfer Tokens",
  },
];

export const USE_CASES: UseCase[] = [
  {
    title: "Scenario: Betting on NGX All-Share Index",
    subtitle: "Nigerian retail investor (Chidi) with $500 capital",
    goal: "Earn passive income while speculating on local market movements",
    color: "amber",
    steps: [
      "Chidi deposits $500 worth of USDC into staking pool",
      "Platform automatically stakes funds, earning 10% APY baseline",
      "Chidi analyzes NGX trends and predicts Dangote Cement will rise 8% in 2 weeks",
      "Allocates $150 (30% of stake) to prediction at 3:1 odds",
      "After 2 weeks, Chainlink oracle confirms 9.2% price increase",
      "Chidi wins: $150 × 3 = $450 profit + original $150 + $4 staking rewards",
      "Total portfolio: $500 + $450 + $4 = $954 (90.8% return in 2 weeks)",
    ],
    alternative: {
      title: "Alternative Outcome (Loss)",
      desc: "If Dangote Cement drops instead, Chidi loses $150 bet but retains $350 stake + $4 rewards = $354 total (29.2% loss mitigated by staking)",
    },
  },
  {
    title: "Scenario: Oil Price Protection for Transport Business",
    subtitle: "Lagos logistics company (TransMove Ltd)",
    goal: "Hedge against rising fuel costs while earning on capital",
    color: "orange",
    steps: [
      "Company stakes $10,000 corporate treasury in stablecoin pool",
      "Earns 8% APY from protocol fees ($800/year passive)",
      "Predicts oil will rise above $95/barrel in Q1 2026 (currently $87)",
      "Places $3,000 bet on 'Brent Crude > $95 by March 2026' at 2.5:1 odds",
      "If oil hits $98, wins $7,500 profit → offsets increased fuel expenses",
      "If oil stays low, loses $3,000 but benefits from cheaper fuel anyway",
      "Net result: Natural hedge + staking income regardless of outcome",
    ],
    outcomes: [
      {
        type: "Win Scenario",
        result: "$7,500 betting profit + $200 staking = $7,700 gain to offset fuel costs",
      },
      {
        type: "Loss Scenario",
        result: "-$3,000 bet loss + $200 staking + cheaper fuel = Net positive from operations",
      },
    ],
  },
  {
    title: "Scenario: Maximizing Crypto Portfolio Returns",
    subtitle: "DeFi enthusiast (Sarah) with 5 ETH",
    goal: "Beat traditional staking yields through active predictions",
    color: "emerald",
    steps: [
      "Stakes 5 ETH (~$10,000) in platform pool earning 12% APY + governance tokens",
      "Uses position as collateral for multiple small bets across tech stocks:",
      "  • $1,000 on 'Apple reaches $250' (2:1 odds)",
      "  • $800 on 'NVIDIA drops below $120' (3:1 odds)",
      "  • $1,200 on 'Microsoft up 5% this month' (1.5:1 odds)",
      "Diversifies risk across 3 predictions instead of single large bet",
      "Monthly results: Wins 2 bets ($2,800 profit), loses 1 ($1,200 loss) = $1,600 net + $100 staking",
      "Annualized return: 12% staking + ~192% betting profits = 204% APY",
    ],
    warning:
      "This aggressive strategy requires market knowledge and accepts high volatility. Conservative users should limit betting exposure to 10-20% of stake.",
  },
];