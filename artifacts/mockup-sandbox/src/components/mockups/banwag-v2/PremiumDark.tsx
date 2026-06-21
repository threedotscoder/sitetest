import React, { useState, useEffect } from "react";
import { 
  Feather, 
  Search, 
  Menu, 
  ChevronLeft, 
  ChevronRight, 
  Dice5, 
  User, 
  Quote 
} from "lucide-react";
import { SiFacebook, SiInstagram, SiGithub } from "react-icons/si";

const HERO_SLIDES = [
  {
    category: "OPINION",
    title: "The Figure of Being a Father Figure",
    excerpt: "Exploring the modern dynamics of fatherhood and what it means to be a guiding light in today's fast-paced world.",
    author: "Maria Santos",
    date: "June 18 2025",
    image: "/__mockup/images/fathers-day.png"
  },
  {
    category: "NEWS",
    title: "SMC Debuts New Science and Technology Building",
    excerpt: "The state-of-the-art facility promises to revolutionize STEM education for the next generation of innovators.",
    author: "Juan Dela Cruz",
    date: "June 15 2025",
    gradient: "from-blue-900/60 to-transparent"
  },
  {
    category: "FEATURE",
    title: "Preserving Campus Traditions in a Digital Age",
    excerpt: "How student organizations are keeping decades-old customs alive while adapting to an increasingly virtual environment.",
    author: "Ana Reyes",
    date: "June 12 2025",
    gradient: "from-purple-900/60 to-transparent"
  }
];

const NEWS_ARTICLES = [
  { title: "University Tops National Academic Competition", author: "News Desk", date: "June 17 2025" },
  { title: "SMC Opens Sci-Tech Building", author: "Juan Dela Cruz", date: "June 15 2025" },
  { title: "Freshmen Orientation Week Schedule Released", author: "Student Council", date: "June 14 2025" },
  { title: "Mental Health Campaign Gains Momentum", author: "Ana Reyes", date: "June 10 2025" },
  { title: "BANWAG Wins Best Publication Award", author: "Editorial Board", date: "June 05 2025" },
  { title: "Scholarship Expansion Announced for Fall Semester", author: "News Desk", date: "June 01 2025" }
];

const SPORTS_ARTICLES = [
  { title: "Wildcats Clinch Championship in Overtime Thriller", author: "Sports Desk", date: "June 16 2025" },
  { title: "Swimmers Break Three Regional Records", author: "Mark Villanueva", date: "June 14 2025" },
  { title: "Volleyball Advances to Final Four", author: "Sports Desk", date: "June 12 2025" },
  { title: "Track Medals Swept by Freshmen Talents", author: "Elena Cruz", date: "June 08 2025" }
];

const OPINION_ARTICLES = [
  { title: "The Figure of Being a Father Figure", author: "Maria Santos", date: "June 18 2025", image: "/__mockup/images/fathers-day.png" },
  { title: "Why Campus Journalism Still Matters in the Age of TikTok", author: "Editor in Chief", date: "June 10 2025", gradient: "from-indigo-900/50 to-transparent" }
];

export function PremiumDark() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="font-sans min-h-screen text-gray-100 selection:bg-indigo-500/30 overflow-x-hidden" style={{ backgroundColor: "#0a0b11" }}>
      
      {/* UTILITY BAR */}
      <div className="bg-white/5 border-b border-white/5 px-4 py-1.5 flex justify-between items-center text-[11px] font-medium tracking-wide uppercase text-white/70">
        <div className="flex items-center gap-3">
          <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-sm font-bold">LATEST</span>
          <span className="hidden sm:inline truncate max-w-md">University Tops National Academic Competition</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 transition-colors">
            <Dice5 className="w-3.5 h-3.5" />
            <span>FEELING LUCKY</span>
          </button>
          <div className="hidden md:flex gap-4">
            <a href="#" className="hover:text-white transition-colors">ABOUT</a>
            <a href="#" className="hover:text-white transition-colors">STAFF</a>
            <a href="#" className="hover:text-white transition-colors">CONTACT</a>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="fixed top-12 left-0 right-0 z-50 px-4 sm:px-8 flex justify-center pointer-events-none">
        <nav className="pointer-events-auto bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center justify-between w-full max-w-5xl shadow-2xl">
          <div className="flex items-center gap-2 text-white">
            <Feather className="w-5 h-5 text-indigo-400" />
            <span className="font-black tracking-tight text-sm">THE BANWAG</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <a href="#" className="text-white/70 hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">NEWS</a>
            <a href="#" className="text-white relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-indigo-500">OPINION</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">FEATURES</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">LITERARY</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">SPORTS</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-white/70 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="md:hidden text-white/70 hover:text-white transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </div>

      {/* HERO CAROUSEL */}
      <section className="relative min-h-[90vh] w-full flex items-end pb-24 pt-32 overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            {slide.image ? (
              <img src={slide.image} className="absolute inset-0 w-full h-full object-cover" alt="" />
            ) : (
              <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} opacity-40`} />
            )}
            {/* Heavy vignette overlay ending exactly at the background color */}
            <div 
              className="absolute inset-0" 
              style={{
                background: `linear-gradient(to bottom, transparent 0%, rgba(10, 11, 17, 0.4) 40%, rgba(10, 11, 17, 0.95) 80%, #0a0b11 100%)`
              }} 
            />
          </div>
        ))}

        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-12 flex justify-between items-end">
          <div className="max-w-3xl">
            <div className="inline-block bg-[#F59E0B] text-black text-xs font-black px-3 py-1 mb-6 uppercase tracking-wider rounded-sm">
              {HERO_SLIDES[currentSlide].category}
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] mb-6 tracking-tight">
              {HERO_SLIDES[currentSlide].title}
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl font-light leading-relaxed">
              {HERO_SLIDES[currentSlide].excerpt}
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/10">
                  <User className="w-5 h-5 text-white/60" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{HERO_SLIDES[currentSlide].author}</div>
                  <div className="text-white/50 text-xs">{HERO_SLIDES[currentSlide].date}</div>
                </div>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <button className="px-6 py-2 border border-indigo-500 text-indigo-400 font-bold text-sm hover:bg-indigo-500 hover:text-white transition-all rounded-sm tracking-wide">
                READ MORE
              </button>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-end gap-6">
            <div className="flex gap-3">
              <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all backdrop-blur-sm">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={nextSlide} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all backdrop-blur-sm">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-2">
              {HERO_SLIDES.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-indigo-500' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-6 sm:px-12 py-12 space-y-24">
        
        {/* NEWS SECTION */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-1 h-8 bg-indigo-500 rounded-full"></div>
            <h2 className="text-3xl font-black text-white tracking-tight uppercase">News</h2>
            <div className="flex-1 h-px bg-white/10 ml-4"></div>
            <span className="text-white/30 text-xs italic tracking-wider">ISSUE 42 • VOLUME X</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NEWS_ARTICLES.map((article, idx) => (
              <div key={idx} className="group relative bg-white/5 border border-white/8 rounded-xl overflow-hidden hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-[200px] w-full bg-gradient-to-br from-blue-900/40 to-transparent relative">
                  <div className="absolute top-4 left-4 bg-[#F59E0B] text-black text-[10px] font-black px-2 py-0.5 uppercase tracking-wider rounded-sm">
                    NEWS
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-3 leading-snug group-hover:text-indigo-300 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-6 line-clamp-2">
                    A brief excerpt of the news article goes here to give readers a preview of the content inside.
                  </p>
                  <div className="flex justify-between items-center text-xs text-white/40 mt-auto pt-4 border-t border-white/10">
                    <span className="font-semibold text-white/60">{article.author}</span>
                    <span>{article.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* OPINION SECTION */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-1 h-8 bg-[#F59E0B] rounded-full"></div>
            <h2 className="text-3xl font-black text-white tracking-tight uppercase">Opinion</h2>
            <div className="flex-1 h-px bg-white/10 ml-4"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {OPINION_ARTICLES.map((article, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden min-h-[400px] flex flex-col justify-end border border-white/10 hover:border-indigo-500/50 transition-colors">
                {article.image ? (
                  <img src={article.image} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${article.gradient || 'from-gray-800 to-gray-900'}`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b11] via-[#0a0b11]/80 to-transparent"></div>
                
                <div className="relative z-10 p-8 sm:p-10">
                  <Quote className="w-12 h-12 text-indigo-500/40 mb-6" />
                  <h3 className="text-2xl sm:text-3xl font-black text-white mb-4 leading-tight group-hover:text-indigo-300 transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <User className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <div className="font-bold text-white/90 text-sm">{article.author}</div>
                      <div className="text-white/50 text-xs">{article.date}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SPORTS SECTION */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-1 h-8 bg-indigo-500 rounded-full"></div>
            <h2 className="text-3xl font-black text-white tracking-tight uppercase">Sports</h2>
            <div className="flex-1 h-px bg-white/10 ml-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPORTS_ARTICLES.map((article, idx) => (
              <div key={idx} className="group relative bg-white/5 border border-white/8 rounded-xl overflow-hidden hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300">
                <div className="h-[140px] w-full bg-gradient-to-br from-amber-900/40 to-transparent relative">
                   <div className="absolute top-4 left-4 bg-[#F59E0B] text-black text-[10px] font-black px-2 py-0.5 uppercase tracking-wider rounded-sm">
                    SPORTS
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-white mb-4 leading-snug group-hover:text-[#F59E0B] transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex justify-between items-center text-[11px] text-white/40 mt-auto pt-4 border-t border-white/10">
                    <span className="font-semibold text-white/60">{article.author}</span>
                    <span>{article.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#0a0b11] pt-20 pb-10 px-6 sm:px-12 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24 mb-16">
          
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-white">
              <Feather className="w-8 h-8 text-indigo-500" />
              <span className="font-black tracking-tight text-xl">THE BANWAG</span>
            </div>
            <p className="text-white/50 italic text-sm max-w-sm">
              Illuminating minds, sparking conversations, and documenting the campus journey since 1985.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all">
                <SiFacebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all">
                <SiInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all">
                <SiGithub className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white">Subscribe to Newsletter</h4>
            <div className="space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              />
              <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider mb-2">Sections</h4>
              <a href="#" className="block text-white/60 hover:text-white hover:translate-x-1 transition-all text-sm">News</a>
              <a href="#" className="block text-white/60 hover:text-white hover:translate-x-1 transition-all text-sm">Opinion</a>
              <a href="#" className="block text-white/60 hover:text-white hover:translate-x-1 transition-all text-sm">Features</a>
              <a href="#" className="block text-white/60 hover:text-white hover:translate-x-1 transition-all text-sm">Sports</a>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider mb-2">About</h4>
              <a href="#" className="block text-white/60 hover:text-white hover:translate-x-1 transition-all text-sm">Our Story</a>
              <a href="#" className="block text-white/60 hover:text-white hover:translate-x-1 transition-all text-sm">Editorial Board</a>
              <a href="#" className="block text-white/60 hover:text-white hover:translate-x-1 transition-all text-sm">Contact Us</a>
              <a href="#" className="block text-white/60 hover:text-white hover:translate-x-1 transition-all text-sm">Join the Team</a>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/20">
          <p>© 2025 The Banwag Publication. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white/50 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/50 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
