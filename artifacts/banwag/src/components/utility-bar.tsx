import { ChevronDown, Dices } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function UtilityBar() {
  const [isLuckyAnimating, setIsLuckyAnimating] = useState(false);

  const handleFeelingLucky = () => {
    setIsLuckyAnimating(true);
    // Dispatch a custom event that article cards can listen to
    window.dispatchEvent(new CustomEvent('feeling-lucky'));
    setTimeout(() => setIsLuckyAnimating(false), 1000);
  };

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

        <button 
          onClick={handleFeelingLucky}
          className={cn(
            "flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors",
            isLuckyAnimating && "animate-pulse text-primary"
          )}
          data-testid="utility-lucky"
        >
          <Dices className="w-5 h-5" />
          <span className="hidden md:inline">FEELING LUCKY</span>
        </button>
      </div>
    </div>
  );
}
