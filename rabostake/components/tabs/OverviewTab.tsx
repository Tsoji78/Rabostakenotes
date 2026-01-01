import { Shield, Zap, CheckCircle2, AlertCircle } from "lucide-react";
import {
  FEATURES,
  USER_JOURNEY_STEPS,
  STAKING_FEATURES,
  BETTING_FEATURES,
} from "@/constants/data";

export const OverviewTab = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* System Overview Card */}
      <div
        className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm 
                    p-10 border border-amber-500/20 shadow-2xl"
      >
        <h2 className="text-3xl font-light mb-4 text-amber-400 tracking-wide">
          System Overview
        </h2>
        <div className="h-px bg-gradient-to-r from-amber-500/50 via-amber-400/20 to-transparent mb-6"></div>
        <p className="text-lg text-slate-300 leading-relaxed font-light">
          A hybrid staking-betting platform that combines passive yield
          generation with speculative betting on real-world assets. Users stake
          tokens to earn baseline rewards while participating in prediction
          markets for amplified returns.
        </p>
      </div>

      {/* Two-column feature grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Staking Layer */}
        <div
          className="bg-gradient-to-br from-emerald-950/50 to-slate-900/50 p-8 border 
                      border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 
                      group hover:shadow-lg hover:shadow-emerald-500/10"
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield
              className="text-emerald-400 group-hover:scale-110 transition-transform"
              size={28}
            />
            <h3 className="text-2xl font-light text-emerald-300 tracking-wide">
              Staking Layer
            </h3>
          </div>
          <ul className="space-y-3 text-slate-300">
            {STAKING_FEATURES.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2
                  className="text-emerald-400 mt-1 flex-shrink-0"
                  size={18}
                />
                <span className="font-light">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Betting Layer */}
        <div
          className="bg-gradient-to-br from-orange-950/50 to-slate-900/50 p-8 border 
                      border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 
                      group hover:shadow-lg hover:shadow-orange-500/10"
        >
          <div className="flex items-center gap-3 mb-6">
            <Zap
              className="text-orange-400 group-hover:scale-110 transition-transform"
              size={28}
            />
            <h3 className="text-2xl font-light text-orange-300 tracking-wide">
              Betting Layer
            </h3>
          </div>
          <ul className="space-y-3 text-slate-300">
            {BETTING_FEATURES.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <AlertCircle
                  className="text-orange-400 mt-1 flex-shrink-0"
                  size={18}
                />
                <span className="font-light">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Key Features */}
      <div className="grid md:grid-cols-3 gap-6">
        {FEATURES.map((feature, idx) => (
          <div
            key={idx}
            className={`bg-slate-900/60 p-8 border border-${feature.color}-500/20 
                      hover:border-${feature.color}-500/40 transition-all duration-300 
                      group hover:shadow-lg hover:shadow-${feature.color}-500/10`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <feature.icon
              className={`text-${feature.color}-400 mb-4 group-hover:scale-110 transition-transform`}
              size={32}
            />
            <h4
              className={`text-xl font-light mb-3 text-${feature.color}-300 tracking-wide`}
            >
              {feature.title}
            </h4>
            <p className="text-slate-400 font-light leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>

      {/* User Flow */}
      <div className="bg-slate-900/60 p-10 border border-amber-500/20">
        <h3 className="text-2xl font-light mb-8 text-amber-400 tracking-wide">
          User Journey
        </h3>
        <div className="space-y-6">
          {USER_JOURNEY_STEPS.map((item) => (
            <div key={item.step} className="flex gap-6 group">
              <div
                className={`flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br ${item.color} 
                            flex items-center justify-center text-2xl font-light text-slate-950 
                            shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                {item.step}
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-light mb-2 text-amber-300 tracking-wide">
                  {item.title}
                </h4>
                <p className="text-slate-400 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};