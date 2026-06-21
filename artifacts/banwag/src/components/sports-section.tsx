import { User } from "lucide-react";

const sportsArticles = [
  {
    id: 1,
    title: "Wildcats Clinch Regional Basketball Championship",
    category: "BASKETBALL",
    excerpt: "A thrilling overtime victory secures the title for SMC's varsity team.",
    author: "Mark Gomez",
    date: "October 18, 2025",
    color: "from-orange-900 to-slate-900"
  },
  {
    id: 2,
    title: "SMC Swimmers Break Three Records at Inter-School Meet",
    category: "SWIMMING",
    excerpt: "Exceptional performances in freestyle and relay events highlight the weekend.",
    author: "Lisa Ocampo",
    date: "October 5, 2025",
    color: "from-cyan-900 to-slate-900"
  },
  {
    id: 3,
    title: "Volleyball Team Advances to National Finals",
    category: "VOLLEYBALL",
    excerpt: "Straight-set dominance propels the women's team to the ultimate stage.",
    author: "Mark Gomez",
    date: "September 22, 2025",
    color: "from-fuchsia-900 to-slate-900"
  },
  {
    id: 4,
    title: "COSAS Track and Field Athletes Earn National Medals",
    category: "ATHLETICS",
    excerpt: "Sprinters and jumpers bring home pride with podium finishes.",
    author: "Carlos Rivera",
    date: "September 10, 2025",
    color: "from-yellow-900 to-slate-900"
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

export default function SportsSection() {
  return (
    <section>
      <SectionHeader title="SPORTS" />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {sportsArticles.map((article) => (
          <article 
            key={article.id}
            className="group flex flex-col bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            data-testid={`sports-card-${article.id}`}
          >
            <div className={`w-full h-40 bg-gradient-to-br ${article.color}`} />
            
            <div className="p-5 flex flex-col flex-grow">
              <div className="mb-3">
                <span className="text-xs font-bold text-primary tracking-widest uppercase">
                  {article.category}
                </span>
              </div>
              <h3 className="text-lg font-bold leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-3">
                {article.title}
              </h3>
              <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-grow">
                {article.excerpt}
              </p>
              
              <div className="flex items-center gap-2 mt-auto pt-3 border-t border-border/50">
                <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <User className="w-3 h-3 text-muted-foreground" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold">{article.author}</span>
                  <span className="text-[9px] text-muted-foreground">{article.date}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
