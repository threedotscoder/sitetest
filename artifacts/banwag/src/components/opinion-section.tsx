import { User } from "lucide-react";
import fathersDayImg from "@assets/image_1782025162604.png";
import { type ArticleData } from "@/components/article-modal";

const opinionArticles: (ArticleData & { id: number; color?: string; image?: string })[] = [
  {
    id: 1,
    title: "The Figure of Being a Father Figure",
    category: "OPINION",
    excerpt: "A deep dive into the evolving role of fathers and the enduring impact they have on our lives and choices.",
    author: "Maria Santos",
    date: "June 18, 2025",
    image: fathersDayImg,
    content: `Every June, we celebrate the men who shaped us — those who stayed, who sacrificed, and who led by quiet example. But what does it mean to be a "father figure" beyond biology?\n\nFor many students here at St. Michael's College, a father figure isn't always a biological father. He's a teacher who stayed after class, an uncle who showed up, a coach who believed in you when no one else did.\n\nFatherhood, in its truest form, is presence. It is not measured in gifts or grand gestures, but in the small, consistent acts of love that build a child's world.\n\nThis Father's Day, let us celebrate not just the fathers we were given, but the ones who chose us — and the ones we are still becoming.\n\nHappy Father's Day.`
  },
  {
    id: 2,
    title: "Why Campus Journalism Still Matters in the Age of Social Media",
    category: "EDITORIAL",
    excerpt: "In an era of instant gratification and viral fake news, the structured rigor of campus publications is more crucial than ever.",
    author: "Editorial Board",
    date: "May 5, 2025",
    color: "from-slate-800 to-slate-900",
    content: `In an age where anyone can publish anything in seconds, why does campus journalism still matter?\n\nBecause rigor matters. Because truth requires effort. Because the discipline of verifying facts, seeking multiple sources, and writing with clarity is not a relic — it's a lifeline.\n\nViral content is easy. Honest reporting is hard. And students who commit to the latter are doing something quietly radical: they are choosing truth over traffic.\n\nAt Banwag, we don't chase what's trending. We report what's true, what's relevant, and what the SMC community deserves to know. We train not just writers, but thinkers.\n\nIn a world of noise, campus journalism is a school for discernment. And the world needs discernment now more than ever.`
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

type OpinionSectionProps = {
  onOpenArticle: (article: ArticleData) => void;
};

export default function OpinionSection({ onOpenArticle }: OpinionSectionProps) {
  return (
    <section>
      <SectionHeader title="OPINION" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {opinionArticles.map((article) => (
          <article
            key={article.id}
            onClick={() => onOpenArticle(article)}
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
