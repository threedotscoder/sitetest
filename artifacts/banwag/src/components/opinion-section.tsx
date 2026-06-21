import { User } from "lucide-react";
import fathersDayImg from "@assets/image_1782025162604.png";

const opinionArticles = [
  {
    id: 1,
    title: "The Figure of Being a Father Figure",
    category: "OPINION",
    excerpt: "A deep dive into the evolving role of fathers and the enduring impact they have on our lives and choices.",
    author: "Maria Santos",
    date: "June 18, 2025",
    image: fathersDayImg
  },
  {
    id: 2,
    title: "Why Campus Journalism Still Matters in the Age of Social Media",
    category: "EDITORIAL",
    excerpt: "In an era of instant gratification and viral fake news, the structured rigor of campus publications is more crucial than ever.",
    author: "Editorial Board",
    date: "May 5, 2025",
    color: "from-slate-800 to-slate-900"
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

export default function OpinionSection() {
  return (
    <section>
      <SectionHeader title="OPINION" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {opinionArticles.map((article) => (
          <article 
            key={article.id}
            className="group relative flex flex-col md:flex-row bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full"
            data-testid={`opinion-card-${article.id}`}
          >
            {/* Image Side */}
            <div className="w-full md:w-2/5 h-64 md:h-auto shrink-0 relative">
              {article.image ? (
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${article.image})` }}
                />
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-br ${article.color}`} />
              )}
            </div>
            
            {/* Content Side */}
            <div className="p-6 md:p-8 flex flex-col flex-grow justify-center bg-card">
              <div className="mb-4">
                <span className="text-xs font-bold text-primary tracking-widest uppercase">
                  {article.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold leading-tight mb-4 group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {article.excerpt}
              </p>
              
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold">{article.author}</span>
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
