import { User } from "lucide-react";
import fathersDayImg from "@assets/image_1782025162604.png";
import womenImg from "@assets/image_1782028112048.png";
import { type ArticleData } from "@/components/article-modal";

const opinionArticles: (ArticleData & { id: number; color?: string; image?: string })[] = [
  {
    id: 1,
    title: "The Figure of Being a Father Figure",
    category: "FEATURE",
    excerpt: "Every June of the year, people spend looking at the calendar realizing the moment of 'celebration' for father's day.",
    author: "Mar Andre C. Buhisan",
    date: "June 2026",
    image: fathersDayImg,
    content: `Every June of the year, people spend looking at the calendar daily realizing the moment of 'celebration' for father's day. Social media feeds flood with curated photographs and affectionate paragraphs. It is a beautiful, necessary burst of gratitude.

Then one ask themselves: When a father pours his entire life into building a stage for his children to stand on, what happens to the buried fragments of his own?

The deeply romanticized narrative of fatherhood is one of beautiful, seamless sacrifice—the idea that a man can willingly lay down his own ambitions, hobbies, and identity to become a provider, and feel nothing but absolute joy in the erasure of himself.

But the human heart is rarely that simple.

The heavy truth is that fathers are not born as anchors; they are molded into them by necessity.

The love between a father and a child is often heavy because it is laced with this quiet debt. Father's Day, then, is not just about saying "thank you" for the things given.

It is a somber, deeply reverent acknowledgment of the things lost. It is looking at the man who built your world and recognizing that the highest mountain you stand on was carved out of the valley of his forgotten self.

Happy Father's Day.

By: Mar Andre C. Buhisan
Graphics by: Krystel Carpentero`
  },
  {
    id: 2,
    title: "This world is nothing without you",
    category: "FEATURE",
    excerpt: "In an era of inequality and silence, this world is a testament to why women are worthy of celebration.",
    author: "Gwen S. Epe",
    date: "March 8, 2026",
    image: womenImg,
    content: `Who am I without the women in my life?

Who are you without a woman?

Have you ever asked the same questions to yourself?

I can't help but reflect on how valuable women really are. And no, it is not a statement to claim that women are above other genders, nor that women are of more worth than others, but it is a truth that culture and society fail to recognize.

Dear woman, you are not just a victim, you are a victor. You are deserving of this celebration not just because you showed up with strength, but far more than that, you are YOU.

This world is nothing without you.

Karapat-dapat ka, tayo, mga babae, na ipagdiriwang hindi dahil babae lang tayo, inaabuso, minaltrato, dinurog ang dignidad at pagkatao; karapat-dapat tayong ipagdiriwang dahil babae tayo. May Karapatan. May paninindigan. May pangarap. May silbi. May puso. May buhay.

By: Gwen S. Epe`
  }
];

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center w-full mb-8 gap-4">
      <div className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-8 py-2.5 font-black text-lg tracking-wider uppercase rounded-full shadow-md shrink-0 flex items-center gap-2">
        <span>★</span>
        {title}
        <span>★</span>
      </div>
      <div className="h-0.5 bg-gradient-to-r from-amber-400 to-transparent flex-grow rounded-full"></div>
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
            <div className="w-full md:w-2/5 h-64 md:h-auto shrink-0 relative">
              {article.image ? (
                <img
                  src={article.image}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-br ${article.color}`} />
              )}
            </div>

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
