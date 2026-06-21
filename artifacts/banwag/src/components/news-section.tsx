import { useState, useEffect } from "react";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";
import { type ArticleData } from "@/components/article-modal";
import fathersDayImg from "@assets/image_1782025162604.png";

const newsArticles: (ArticleData & { id: number; color: string; image?: string })[] = [
  {
    id: 1,
    title: "The figure of being a Father figure",
    category: "FEATURE",
    excerpt: "Exploring the profound impact of fatherhood in modern society and the enduring legacy of a father's guidance.",
    author: "Maria Santos",
    date: "June 18, 2026",
    image: fathersDayImg,
    color: "from-blue-900 to-slate-900",
    content: `Every June, we celebrate the men who shaped us — those who stayed, who sacrificed, and who led by quiet example. But what does it mean to be a "father figure" beyond biology?\n\nFor many students here at St. Michael's College, a father figure isn't always a biological father. He's a teacher who stayed after class, an uncle who showed up, a coach who believed in you when no one else did.\n\nFatherhood, in its truest form, is presence. It is not measured in gifts or grand gestures, but in the small, consistent acts of love that build a child's world.\n\nThis Father's Day, let us celebrate not just the fathers we were given, but the ones who chose us — and the ones we are still becoming.\n\nHappy Father's Day.`
  },
  {
    id: 2,
    title: "Araw sa pag-sigaw ng kalayaan",
    category: "NEWS",
    excerpt: "Taon-taon, ipinagdiriwang natin ang ating kalayaan — ngunit ano nga ba ang tunay na kahulugan nito para sa ating mga kabataan ngayon?",
    author: "Juan Dela Cruz",
    date: "June 12, 2026",
    image: undefined,
    color: "from-emerald-900 to-slate-900",
    content: `Taon-taon, sa ika-12 ng Hunyo, nagtitipon tayo upang ipagdiwang ang kalayaang ipinagkaloob ng ating mga bayani. Ngunit sa gitna ng pagdiriwang, kailangan nating itanong: naranasan na ba natin ang tunay na kalayaan?\n\nSa panahon ng teknolohiya at mabilis na pagbabago, maraming hamon ang kinakaharap ng kabataang Pilipino — mula sa disimpormasyon hanggang sa kawalan ng trabaho. Ang kalayaan ay hindi lamang pampulitika; ito ay pang-ekonomiya, panlipunan, at pangkultura.\n\nBilang mga estudyante ng St. Michael's College, tayo ay hinubog upang maging mga tagapagtanggol ng katotohanan at ng boses ng taumbayan. Ang ating panulat ay ating sandata, at ang ating puso ay ating kompas.\n\nTayo ay hindi Pilipino lamang sa pangalan — tayo ay Pilipino sa gawa, sa puso, at sa adhikain.`
  },
  {
    id: 3,
    title: "This world is nothing without you",
    category: "EDITORIAL",
    excerpt: "A reflection on the women who shape us — mothers, sisters, mentors — and the invisible labor of love that holds our world together.",
    author: "Ana Reyes",
    date: "March 8, 2026",
    image: undefined,
    color: "from-purple-900 to-slate-900",
    content: `Who am I without the women in my life?\n\nWithout my mother, who woke before dawn to pack my baon and stayed up late to check my homework. Without my teacher, who saw something in me I could not yet see in myself. Without my classmates, who handed me tissues during the hard days and celebrated beside me during the good ones.\n\nThis world — my world — is nothing without them.\n\nIn the stories we tell, women are often the supporting characters. But in real life, they are architects. They build the homes, the classrooms, and the communities that shelter us all.\n\nTo every woman who has loved quietly, sacrificed loudly, and refused to be erased — this editorial is for you. You are not background. You are the story.\n\nHappy International Women's Day.`
  },
  {
    id: 4,
    title: "Editor-in-Chief Message",
    category: "EDITORIAL",
    excerpt: "A message from the Editor-in-Chief on the publication's commitment to truth, faith, and student-centered journalism.",
    author: "Editorial Board",
    date: "January 10, 2026",
    image: undefined,
    color: "from-indigo-900 to-slate-900",
    content: `First and foremost, I want to thank every reader, writer, photographer, and layout artist who has made Banwag what it is today.\n\nWhen I first joined this publication, I came in with a simple belief: that the truth matters, and that students deserve to hear it. Years later, that belief has only grown stronger.\n\nIn a world flooded with noise, Banwag remains a space for careful, thoughtful, and honest reporting. We do not chase clicks — we chase truth. We do not sensationalize — we illuminate.\n\nTo our writers: your words have power. Use them with courage and compassion.\nTo our readers: thank you for trusting us with your time and attention.\nTo the SMC community: we write for you, always.\n\nGrounded by truth, guided by faith — signing off.`
  },
  {
    id: 5,
    title: "Miss Buru-un 2026 Winner",
    category: "FEATURE",
    excerpt: "Congratulations to Queen Ericka Rain Chavez, crowned Miss Buru-un 2026 in a night of grace, talent, and community pride.",
    author: "Eliza Torres",
    date: "February 14, 2026",
    image: undefined,
    color: "from-rose-900 to-slate-900",
    content: `Congratulations, Queen Ericka Rain Chavez, for your well-deserved victory at the Miss Buru-un 2026 pageant!\n\nThe event, held at the SMC covered court, was a celebration of grace, talent, and community spirit. Ericka impressed judges and audiences alike with her poise, her advocacy for youth mental health, and her heartfelt response during the Q&A portion.\n\n"I believe that every young person deserves to be heard," she said. "And if wearing this crown can give even one student the courage to speak up, then I have done my job."\n\nBeyond the crown and the sash, Ericka represents the best of what our student community can be — compassionate, articulate, and community-driven.\n\nThe Banwag Publication congratulates her and all the candidates who showed up with courage and grace.`
  },
  {
    id: 6,
    title: "BANWAG Wins Best Campus Publication Award",
    category: "ACHIEVEMENT",
    excerpt: "The editorial team's dedication to truth and quality journalism was recognized among peers at the Regional Press Conference.",
    author: "Editorial Board",
    date: "July 15, 2025",
    image: undefined,
    color: "from-amber-900 to-slate-900",
    content: `The Banwag Publication has been awarded Best Campus Publication at the Regional Campus Press Conference, recognizing our team's outstanding commitment to quality, truth, and student-centered journalism.\n\nThis recognition belongs to every student who has contributed to our pages — every late night spent editing, every story chased, every photograph taken.\n\nWe accept this award not as a final destination, but as a reminder of the standard we hold ourselves to. We will continue to serve the SMC community with honesty and dedication.\n\nThank you to our moderator, our advisers, and the entire SMC administration for their unwavering support.`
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

type NewsSectionProps = {
  onOpenArticle: (article: ArticleData) => void;
};

export default function NewsSection({ onOpenArticle }: NewsSectionProps) {
  const [highlightedId, setHighlightedId] = useState<number | null>(null);

  useEffect(() => {
    const handleLucky = () => {
      const randomId = newsArticles[Math.floor(Math.random() * newsArticles.length)].id;
      setHighlightedId(randomId);
      setTimeout(() => setHighlightedId(null), 2000);
    };

    window.addEventListener("feeling-lucky", handleLucky);
    return () => window.removeEventListener("feeling-lucky", handleLucky);
  }, []);

  return (
    <section>
      <SectionHeader title="LATEST STORIES" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsArticles.map((article) => (
          <article
            key={article.id}
            onClick={() => onOpenArticle(article)}
            className={cn(
              "group flex flex-col bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer",
              highlightedId === article.id && "ring-4 ring-primary ring-offset-2 animate-pulse"
            )}
            data-testid={`news-card-${article.id}`}
          >
            {/* Image / Placeholder */}
            {article.image ? (
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-48 object-cover"
              />
            ) : (
              <div className={cn("w-full h-48 bg-gradient-to-br", article.color)} />
            )}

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
