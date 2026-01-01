import { Shield } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-amber-500/20 bg-slate-950/80 backdrop-blur-md mt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between">
          <p className="text-slate-500 font-light">
            © 2025 Hybrid Staking Protocol. Built on Ethereum.
          </p>
          <div className="flex items-center gap-2 text-amber-500">
            <Shield size={16} />
            <span className="text-sm font-light">Audited by CertiK</span>
          </div>
        </div>
      </div>
    </footer>
  );
};