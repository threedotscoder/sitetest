import { useState, useEffect } from "react";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

const newsArticles = [
  {
    id: 1,
    title: "University Tops National Academic Competition for Third Consecutive Year",
    category: "ACADEMICS",
    excerpt: "St. Michael's College delegates secured first place in the rigorous multi-disciplinary contest.",
    author: "Eliza Torres",
    date: "October 10, 2025",
    color: "from-blue-900 to-slate-900"
  },
  {
    id: 2,
    title: "SMC Opens New Science and Technology Building",
    category: "CAMPUS",
    excerpt: "The highly anticipated facility features modern laboratories and collaborative spaces for students.",
    author: "Juan Dela Cruz",
    date: "September 28, 2025",
    color: "from-emerald-900 to-slate-900"
  },
  {
    id: 3,
    title: "Freshmen Orientation Week Highlights Campus Traditions",
    category: "STUDENT LIFE",
    excerpt: "New students were welcomed with a series of events showcasing the vibrant culture of the university.",
    author: "Ana Reyes",
    date: "September 5, 2025",
    color: "from-indigo-900 to-slate-900"
  },
  {
    id: 4,
    title: "Student Council Launches New Mental Health Awareness Campaign",
    category: "HEALTH",
    excerpt: "A new initiative aims to destigmatize mental health issues and provide accessible resources on campus.",
    author: "Miguel Santos",
    date: "August 20, 2025",
    color: "from-purple-900 to-slate-900"
  },
  {
    id: 5,
    title: "BANWAG Wins Best Campus Publication Award at Regional Press Conference",
    category: "ACHIEVEMENT",
    excerpt: "The editorial team's dedication to truth and quality journalism was recognized among peers.",
    author: "Editorial Board",
    date: "July 15, 2025",
    color: "from-amber-900 to-slate-900"
  },
  {
    id: 6,
    title: "Administration Announces Scholarship Expansion for Incoming Students",
    category: "ANNOUNCEMENT",
    excerpt: "More financial aid opportunities will be available next academic year to support deserving students.",
    author: "Eliza Torres",
    date: "July 2, 2025",
    color: "from-rose-900 to-slate-900"
  }
];

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center w-full mb-8">
      <div className="bg-primary text-primary-foreground px-6 py-2 font-black text-xl tracking-wider uppercase shrink-0">
        {title}
      </div>
      <div className="h-1 bg-primary w-full flex-grow"></div>
    </div>
  );
}

export default function NewsSection() {
  const [highlightedId, setHighlightedId] = useState<number | null>(null);

  useEffect(() => {
    const handleLucky = () => {
      const randomId = newsArticles[Math.floor(Math.random() * newsArticles.length)].id;
      setHighlightedId(randomId);
      setTimeout(() => setHighlightedId(null), 2000);
    };

    window.addEventListener('feeling-lucky', handleLucky);
    return () => window.removeEventListener('feeling-lucky', handleLucky);
  }, []);

  return (
    <section>
      <SectionHeader title="NEWS" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsArticles.map((article) => (
          <article 
            key={article.id}
            className={cn(
              "group flex flex-col bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer",
              highlightedId === article.id && "ring-4 ring-primary ring-offset-2 animate-pulse"
            )}
            data-testid={`news-card-${article.id}`}
          >
            {/* Image Placeholder */}
            <div className={cn("w-full h-48 bg-gradient-to-br", article.color)} />
            
            <div className="p-6 flex flex-col flex-grow">
              <div className="mb-4">
                <span className="text-xs font-bold text-primary tracking-widest uppercase">
                  {article.category}
                </span>
              </div>
              <h3 className="text-xl font-bold leading-tight mb-3 group-hover:text-primary transition-colors line-clamp-3">
                {article.title}
              </h3>
              <p className="text-muted-foreground text-sm line-clamp-2 mb-6 flex-grow">
                {article.excerpt}
              </p>
              
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-border/50">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold">{article.author}</span>
                  <span className="text-[10px] text-muted-foreground">{article.date}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
