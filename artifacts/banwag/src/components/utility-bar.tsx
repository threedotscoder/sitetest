import { ChevronDown } from "lucide-react";

export default function UtilityBar() {
  return (
    <div className="w-full bg-white border-b border-border shadow-sm sticky top-0 z-40 md:relative">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <button
          className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors group"
          data-testid="utility-expand"
        >
          EXPAND
          <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
        </button>

        <div className="px-4 py-1 bg-primary text-primary-foreground text-xs font-bold tracking-widest rounded-full shadow-sm">
          LATEST
        </div>

        <div />
      </div>
    </div>
  );
}
