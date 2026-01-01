import { Tab } from "@/types";

interface NavigationProps {
  tabs: Tab[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  mounted: boolean;
}

export const Navigation = ({
  tabs,
  activeTab,
  setActiveTab,
  mounted,
}: NavigationProps) => {
  return (
    <nav
      className={`sticky top-0 z-20 bg-slate-950/90 backdrop-blur-md border-b border-amber-500/10 transition-all duration-1000 delay-200 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((tab, idx) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 font-light tracking-wide transition-all duration-300 
                         border border-transparent whitespace-nowrap ${
                           activeTab === tab.id
                             ? "bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/20 border-amber-400"
                             : "text-slate-400 hover:text-amber-400 hover:border-amber-500/30"
                         }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};