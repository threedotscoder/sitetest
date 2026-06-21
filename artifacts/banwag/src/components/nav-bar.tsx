import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Search, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "NEWS", href: "/news" },
  { name: "FEATURE", href: "/feature" },
  { name: "EDITORIAL", href: "/editorial" },
  { name: "SPORTS", href: "/sports" },
  { name: "LITERARY", href: "/literary" },
];

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4 md:py-6 pointer-events-none flex justify-center"
      )}
    >
      <div
        className={cn(
          "w-full max-w-5xl pointer-events-auto transition-all duration-300 flex items-center justify-between rounded-full px-4 md:px-6 py-3",
          isScrolled
            ? "bg-black/60 backdrop-blur-md shadow-lg"
            : "bg-black/40 backdrop-blur-sm"
        )}
      >
        {/* Search */}
        <div className="flex-1 flex items-center">
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-white/70" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/10 text-white placeholder:text-white/50 border-none outline-none rounded-full py-1.5 pl-9 pr-4 text-sm w-32 focus:w-48 transition-all duration-300 focus:bg-white/20 focus:ring-1 focus:ring-primary"
              data-testid="nav-search"
            />
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative px-2 lg:px-3 py-1 text-xs lg:text-sm font-semibold tracking-wider text-white hover:text-primary transition-colors"
              data-testid={`nav-${link.name.toLowerCase()}`}
            >
              {link.name}
              {link.name === "HOME" && (
                <span className="absolute bottom-0 left-0 w-full h-[3px] bg-primary rounded-t-sm" />
              )}
              {link.name !== "HOME" && (
                <span className="absolute bottom-0 left-0 w-full h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-sm origin-left" />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <div className="flex-1 flex justify-end md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-2"
            data-testid="nav-mobile-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[80px] left-4 right-4 bg-[#0d0e15] rounded-2xl shadow-xl overflow-hidden pointer-events-auto border border-white/10 md:hidden flex flex-col p-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-4 py-3 text-sm font-semibold tracking-wider text-white hover:bg-white/5 hover:text-primary transition-colors border-b border-white/5 last:border-0"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
