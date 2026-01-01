import { ChevronRight, ChevronDown } from "lucide-react";
import { SectionProps } from "@/types";

export const Section = ({
  id,
  title,
  children,
  icon: Icon,
  expandedSections,
  toggleSection,
}: SectionProps) => (
  <div className="mb-4">
    <button
      onClick={() => toggleSection(id)}
      className="w-full px-8 py-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 
                 flex items-center justify-between hover:from-slate-800 hover:via-slate-700 
                 hover:to-slate-800 transition-all duration-300 border border-amber-500/20 
                 group rounded-none shadow-lg hover:shadow-amber-500/10"
    >
      <div className="flex items-center gap-4">
        {Icon && (
          <Icon
            className="text-amber-400 group-hover:text-amber-300 transition-colors"
            size={24}
          />
        )}
        <span className="text-xl font-light tracking-wide text-slate-100">
          {title}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500/30 group-hover:to-amber-400/50 transition-all"></div>
        {expandedSections[id] ? (
          <ChevronDown
            className="text-amber-400 transition-transform duration-300"
            size={20}
          />
        ) : (
          <ChevronRight
            className="text-amber-400 transition-transform duration-300"
            size={20}
          />
        )}
      </div>
    </button>
    {expandedSections[id] && (
      <div
        className="bg-slate-900/40 backdrop-blur-sm border-x border-b border-amber-500/10 
                      p-8 animate-slideDown"
      >
        {children}
      </div>
    )}
  </div>
);