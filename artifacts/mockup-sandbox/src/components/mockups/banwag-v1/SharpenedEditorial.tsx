import React, { useState, useEffect } from "react";
import { 
  Feather, 
  Search, 
  Menu, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown, 
  Dice5, 
  User 
} from "lucide-react";
import { SiFacebook, SiInstagram, SiGithub } from "react-icons/si";

const CAROUSEL_SLIDES = [
  {
    id: 1,
    category: "OPINION",
    title: "The Figure of Being a Father Figure",
    excerpt: "Exploring the profound impact of fatherhood in modern society",
    author: "Maria Santos",
    date: "June 18 2025",
    image: "/__mockup/images/fathers-day.png"
  },
  {
    id: 2,
    category: "NEWS",
    title: "SMC Debuts New Science and Technology Building",
    excerpt: "A state-of-the-art facility poised to elevate engineering and IT programs.",
    author: "Juan Dela Cruz",
    date: "Aug 12 2025",
    image: null
  },
  {
    id: 3,
    category: "FEATURE",
    title: "Preserving Campus Traditions in a Digital Age",
    excerpt: "How student organizations are keeping the spirit alive online and offline.",
    author: "Ana Reyes",
    date: "Sept 5 2025",
    image: null
  }
];

const NEWS_ARTICLES = [
  { id: 1, category: "ACADEMICS", title: "University Tops National Academic Competition", author: "Editorial Board", date: "Oct 10 2025", color: "bg-blue-500" },
  { id: 2, category: "CAMPUS", title: "SMC Opens New Sci-Tech Building", author: "Juan Dela Cruz", date: "Aug 12 2025", color: "bg-green-500" },
  { id: 3, category: "STUDENT LIFE", title: "Freshmen Orientation Week", author: "Student Council", date: "Aug 1 2025", color: "bg-purple-500" },
  { id: 4, category: "HEALTH", title: "Mental Health Campaign", author: "Clinic Staff", date: "July 20 2025", color: "bg-amber-500" },
  { id: 5, category: "ACHIEVEMENT", title: "BANWAG Wins Best Publication Award", author: "Maria Santos", date: "July 15 2025", color: "bg-rose-500" },
  { id: 6, category: "ANNOUNCEMENT", title: "Scholarship Expansion", author: "Admin", date: "July 1 2025", color: "bg-indigo-500" }
];

const SPORTS_ARTICLES = [
  { id: 1, category: "SPORTS", title: "Wildcats Clinch Championship", author: "Sports Desk", date: "Oct 12 2025", color: "bg-blue-600" },
  { id: 2, category: "SPORTS", title: "Swimmers Break Records", author: "Sports Desk", date: "Oct 10 2025", color: "bg-blue-600" },
  { id: 3, category: "SPORTS", title: "Volleyball Advances", author: "Sports Desk", date: "Oct 8 2025", color: "bg-blue-600" },
  { id: 4, category: "SPORTS", title: "Track Medals", author: "Sports Desk", date: "Oct 5 2025", color: "bg-blue-600" }
];

const OPINION_ARTICLES = [
  { id: 1, category: "OPINION", title: "The Figure of Being a Father Figure", author: "Maria Santos", date: "June 18 2025", color: "bg-gray-700" },
  { id: 2, category: "OPINION", title: "Why Campus Journalism Still Matters", author: "Editor in Chief", date: "June 15 2025", color: "bg-gray-700" }
];

function FloatingNav() {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto bg-[#0d0e15]/90 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center gap-8 shadow-2xl">
        <div className="flex items-center gap-6">
          <button className="text-white hover:text-blue-400 transition-colors">
            <Menu className="w-5 h-5" />
          </button>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium tracking-wide">
            <a href="#" className="text-white relative py-1">
              HOME
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-blue-600 rounded-t-sm"></span>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors py-1">NEWS</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors py-1">OPINION</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors py-1">FEATURE</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors py-1">SPORTS</a>
          </nav>
        </div>

        <div className="flex items-center gap-4 text-white border-l border-white/20 pl-6">
          <button className="hover:text-blue-400 transition-colors">
            <Feather className="w-5 h-5" />
          </button>
          <button className="hover:text-blue-400 transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Masthead() {
  return (
    <div className="absolute top-0 left-0 right-0 z-40 flex justify-center py-2 bg-gradient-to-b from-[#0d0e15]/80 to-transparent">
      <span className="text-[10px] uppercase tracking-[0.2em] text-white/70 font-medium">
        St. Michaels College of Iligan Inc — Banwag
      </span>
    </div>
  );
}

function UtilityBar() {
  return (
    <div className="border-b border-gray-200 bg-white sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-gray-600">
        <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
          EXPAND <ChevronDown className="w-3 h-3" />
        </button>
        
        <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1 bg-gray-50">
          <div className="w-2 h-2 rounded-full bg-red-500" style={{ animation: 'pulse 2s infinite' }}></div>
          <span>LATEST UPDATES</span>
        </div>
        
        <button className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
          <Dice5 className="w-4 h-4" /> FEELING LUCKY
        </button>
      </div>
    </div>
  );
}

function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = CAROUSEL_SLIDES[currentSlide];

  return (
    <div className="relative w-full h-[85vh] bg-[#0d0e15] overflow-hidden flex items-end">
      {/* Backgrounds */}
      {CAROUSEL_SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {s.image ? (
            <img 
              src={s.image} 
              alt={s.title}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-purple-900/40" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d0e15]/30 via-[#0d0e15]/60 to-[#0d0e15] mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e15] via-[#0d0e15]/80 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pb-24 md:pb-32">
        <div className="max-w-3xl">
          <div className="inline-block border-l-2 border-blue-500 pl-3 mb-6">
            <span className="text-blue-400 text-sm font-bold tracking-widest uppercase">
              {slide.category}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
            {slide.title}
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
            {slide.excerpt}
          </p>
          
          <div className="flex items-center gap-6">
            <button className="border border-white/20 text-white text-xs font-semibold uppercase tracking-widest px-6 py-3 hover:bg-white hover:text-[#0d0e15] transition-colors">
              READ MORE
            </button>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <User className="w-4 h-4" />
              <span>{slide.author}</span>
              <span className="text-gray-600">•</span>
              <span>{slide.date}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 right-6 z-20 flex items-center gap-4">
        <div className="flex gap-2 mr-4">
          {CAROUSEL_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentSlide ? "bg-blue-500 w-8" : "bg-white/30"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        <button 
          onClick={() => setCurrentSlide((p) => (p - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)}
          className="p-3 rounded-full border border-white/10 text-white hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={() => setCurrentSlide((p) => (p + 1) % CAROUSEL_SLIDES.length)}
          className="p-3 rounded-full border border-white/10 text-white hover:bg-white/10 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function SectionHeader({ title, issue }: { title: string, issue: string }) {
  return (
    <div className="flex items-center mb-8">
      <h2 className="text-2xl font-bold tracking-tight border-l-4 border-blue-600 pl-4 mr-6 whitespace-nowrap">
        {title}
      </h2>
      <div className="flex-grow h-px bg-gray-200"></div>
      <span className="ml-6 text-sm text-gray-400 italic whitespace-nowrap">
        {issue}
      </span>
    </div>
  );
}

function ArticleCard({ article }: { article: any }) {
  return (
    <div className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col h-full relative">
      {/* Top accent strip */}
      <div className={`absolute top-0 left-0 right-0 h-[3px] ${article.color} z-10`}></div>
      
      {/* Image placeholder */}
      <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#0d0e15]/10 group-hover:bg-transparent transition-colors"></div>
      </div>
      
      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-3">
          <span className="inline-block bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
            {article.category}
          </span>
        </div>
        
        <h3 className="font-bold text-lg leading-snug mb-4 group-hover:text-blue-600 transition-colors">
          {article.title}
        </h3>
        
        <div className="mt-auto flex items-center text-xs text-gray-400 gap-2">
          <span className="truncate">{article.author}</span>
          <span>•</span>
          <span className="whitespace-nowrap">{article.date}</span>
        </div>
      </div>
    </div>
  );
}

export function SharpenedEditorial() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-gray-900 selection:bg-blue-200 selection:text-blue-900">
      <FloatingNav />
      
      <div className="relative">
        <Masthead />
        <HeroCarousel />
      </div>
      
      <UtilityBar />
      
      <main className="max-w-7xl mx-auto px-6 py-16 space-y-20">
        
        {/* LATEST NEWS */}
        <section>
          <SectionHeader title="LATEST NEWS" issue="Issue 2026 Vol. 12" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEWS_ARTICLES.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* SPORTS */}
          <div className="lg:col-span-2">
            <SectionHeader title="SPORTS" issue="Issue 2026 Vol. 12" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SPORTS_ARTICLES.map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
          
          {/* OPINION */}
          <div>
            <SectionHeader title="OPINION" issue="Issue 2026 Vol. 12" />
            <div className="flex flex-col gap-6">
              {OPINION_ARTICLES.map(article => (
                <div key={article.id} className="group cursor-pointer">
                  <div className={`h-1 w-12 ${article.color} mb-3`}></div>
                  <h3 className="font-bold text-xl leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center text-xs text-gray-400 gap-2">
                    <span>{article.author}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>
                </div>
              ))}
              
              <div className="mt-4 p-6 bg-gray-50 border border-gray-100 rounded-xl text-center">
                <Feather className="w-8 h-8 mx-auto text-blue-300 mb-3" />
                <h4 className="font-bold text-sm mb-1">Submit an Opinion</h4>
                <p className="text-xs text-gray-500 mb-4">Share your voice with the campus community.</p>
                <button className="text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wider">
                  Write for us &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
        
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0d0e15] text-white pt-20 pb-10 px-6 border-t-[8px] border-blue-600">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          <div className="md:col-span-5 flex flex-col items-start">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-full mb-6">
              <Feather className="w-6 h-6 text-white" />
            </div>
            <div className="mb-6">
              <div className="text-xs font-medium tracking-[0.2em] text-blue-400 mb-1">THE</div>
              <div className="text-3xl font-bold tracking-tight">BANWAG PUBLICATION</div>
            </div>
            <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
              The official student publication of St. Michaels College of Iligan Inc. Igniting minds and illuminating truths since 1985.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <SiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <SiGithub className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Sections</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">News</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Opinion</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Feature</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Sports</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Literary</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-5 bg-white/5 p-8 rounded-xl border border-white/10">
            <h4 className="font-bold text-white mb-2 text-lg">Subscribe to our newsletter</h4>
            <p className="text-sm text-gray-400 mb-6">Get the latest campus news delivered weekly.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="w-full bg-[#161824] border border-white/10 rounded-md px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button 
                type="submit"
                className="w-full bg-white text-[#0d0e15] font-bold text-sm uppercase tracking-wider py-3 rounded-md hover:bg-gray-200 transition-colors"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
          
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} The Banwag Publication. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
