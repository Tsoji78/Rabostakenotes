import { AlertCircle } from "lucide-react";
import { USE_CASES } from "@/constants/data";

export const UseCaseTab = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Use Case Cards */}
      {USE_CASES.map((useCase, idx) => (
        <div
          key={idx}
          className={`bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm 
                     p-10 border border-${useCase.color}-500/20 shadow-2xl`}
        >
          <div className="mb-8">
            <h3
              className={`text-3xl font-light mb-2 text-${useCase.color}-400 tracking-wide`}
            >
              {useCase.title}
            </h3>
            <div className="flex items-center gap-4 text-slate-400 font-light">
              <span className="text-lg">{useCase.subtitle}</span>
              <span className="text-slate-600">•</span>
              <span className="text-lg italic">{useCase.goal}</span>
            </div>
          </div>

          <div className="mb-6">
            <h4 className={`text-xl font-light mb-4 text-${useCase.color}-300`}>
              Implementation Steps
            </h4>
            <ol className="space-y-3">
              {useCase.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className={`flex-shrink-0 w-8 h-8 rounded-full bg-${useCase.color}-500/20`}>
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {useCase.alternative && (
            <div className="bg-slate-950/50 p-6 border-l-4 border-red-500/50">
              <h5 className="text-lg font-light mb-2 text-red-400">
                {useCase.alternative.title}
              </h5>
              <p className="text-slate-400">{useCase.alternative.desc}</p>
            </div>
          )}

          {useCase.outcomes && (
            <div className="grid md:grid-cols-2 gap-4">
              {useCase.outcomes.map((outcome, i) => (
                <div
                  key={i}
                  className={`bg-slate-950/50 p-5 border-l-4 ${
                    i === 0 ? "border-emerald-500/50" : "border-red-500/50"
                  }`}
                >
                  <h5 className={`text-lg ${i === 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {outcome.type}
                  </h5>
                  <p className="text-slate-400">{outcome.result}</p>
                </div>
              ))}
            </div>
          )}

          {useCase.warning && (
            <div className="mt-6 bg-orange-950/30 p-6 border border-orange-500/30">
              <AlertCircle className="text-orange-400" size={24} />
              <h5 className="text-lg text-orange-400">Risk Warning</h5>
              <p className="text-slate-400">{useCase.warning}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};