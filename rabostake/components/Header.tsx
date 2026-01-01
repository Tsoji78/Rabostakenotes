import { TrendingUp } from "lucide-react";

interface HeaderProps {
  mounted: boolean;
}

export const Header = ({ mounted }: HeaderProps) => {
  return (
    <header
      className={`relative z-10 border-b border-amber-500/20 bg-slate-950/80 backdrop-blur-md transition-all duration-1000 ${
        mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-sm">
            <TrendingUp size={32} className="text-slate-950" />
          </div>
          <div>
            <h1
              className="text-5xl font-light tracking-tight text-transparent bg-clip-text 
                         bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400 mb-2"
            >
              Hybrid Staking Protocol
            </h1>
            <p className="text-xl text-slate-400 font-light tracking-wide">
              Tokenized Wealth Management with Prediction Markets
            </p>
          </div>
        </div>
        <div className="h-1 w-32 bg-gradient-to-r from-amber-500 to-transparent"></div>
      </div>
    </header>
  );
};