import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, User } from "lucide-react";
import { cn } from "@/lib/utils";
import fathersDayImg from "@assets/image_1782025162604.png";

const heroSlides = [
  {
    id: 1,
    category: "OPINION",
    title: "The Figure of Being a Father Figure",
    excerpt: "Exploring the profound impact of fatherhood in modern society and the enduring legacy of a father's guidance.",
    author: "Mar Andre C. Buhisan",
    date: "June 2026",
    image: fathersDayImg,
  },
  {
    id: 2,
    category: "NEWS",
    title: "SMC Debuts New Science and Technology Building",
    excerpt: "The newly constructed facility aims to provide state-of-the-art laboratories for students across various disciplines.",
    author: "Juan Dela Cruz",
    date: "August 12, 2025",
    image: null,
    gradient: "bg-gradient-to-br from-[#0d0e15] via-blue-900 to-[#0d0e15]"
  },
  {
    id: 3,
    category: "FEATURE",
    title: "Preserving Campus Traditions in a Digital Age",
    excerpt: "How student organizations are adapting age-old practices for the next generation of digital-native freshmen.",
    author: "Ana Reyes",
    date: "September 5, 2025",
    image: null,
    gradient: "bg-gradient-to-tr from-[#0d0e15] via-slate-800 to-[#0d0e15]"
  }
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] bg-[#0d0e15] overflow-hidden text-white group">
      {/* Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            currentSlide === index ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          {slide.image ? (
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
          ) : (
            <div className={cn("absolute inset-0", slide.gradient)} />
          )}
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e15] via-[#0d0e15]/80 to-transparent md:via-[#0d0e15]/60 md:to-[#0d0e15]/20" />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end pb-16 md:pb-24 px-4 md:px-12 lg:px-24">
            <div className="max-w-4xl mx-auto w-full flex flex-col md:flex-row justify-between items-end gap-8">
              <div className="flex-1 space-y-4 md:space-y-6">
                <span className="inline-block px-4 py-1.5 bg-white text-[#0d0e15] text-xs md:text-sm font-bold tracking-widest rounded-full uppercase">
                  {slide.category}
                </span>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
                  {slide.title}
                </h1>
                <p className="text-sm md:text-lg text-white/80 max-w-2xl line-clamp-2 md:line-clamp-none">
                  {slide.excerpt}
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-white/80" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{slide.author}</p>
                    <p className="text-xs text-white/60">{slide.date}</p>
                  </div>
                </div>
              </div>
              
              <button 
                className="shrink-0 px-8 py-4 border-2 border-white text-white font-bold tracking-wider hover:bg-white hover:text-[#0d0e15] transition-colors rounded-sm"
                data-testid={`hero-read-more-${index}`}
              >
                READ MORE
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full text-white transition-all opacity-0 group-hover:opacity-100"
        data-testid="hero-prev"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full text-white transition-all opacity-0 group-hover:opacity-100"
        data-testid="hero-next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "w-2 h-2 rounded-full transition-all",
              currentSlide === index ? "w-8 bg-primary" : "bg-white/50 hover:bg-white/80"
            )}
            data-testid={`hero-dot-${index}`}
          />
        ))}
      </div>
    </section>
  );
}
