import { useState, useEffect } from "react";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";
import { type ArticleData } from "@/components/article-modal";
import fathersDayImg from "@assets/image_1782025162604.png";
import kalayaanImg from "@assets/image_1782028074306.png";
import missBuruunImg from "@assets/image_1782028095455.png";
import eicImg from "@assets/image_1782028107843.png";
import womenImg from "@assets/image_1782028112048.png";

const newsArticles: (ArticleData & { id: number; color: string; image?: string })[] = [
  {
    id: 1,
    title: "The figure of being a Father figure",
    category: "FEATURE",
    excerpt: "Every June of the year, people spend looking at the calendar realizing the moment of 'celebration' for father's day.",
    author: "Mar Andre C. Buhisan",
    date: "June 2026",
    image: fathersDayImg,
    color: "from-blue-900 to-slate-900",
    content: `Every June of the year, people spend looking at the calendar daily realizing the moment of 'celebration' for father's day. Social media feeds flood with curated photographs and affectionate paragraphs. It is a beautiful, necessary burst of gratitude.

Then one ask themselves: When a father pours his entire life into building a stage for his children to stand on, what happens to the buried fragments of his own?

The deeply romanticized narrative of fatherhood is one of beautiful, seamless sacrifice—the idea that a man can willingly lay down his own ambitions, hobbies, and identity to become a provider, and feel nothing but absolute joy in the erasure of himself.

But the human heart is rarely that simple.

The heavy truth is that fathers are not born as anchors; they are molded into them by necessity.

Before the calloused hands, the weary commutes, and the heavy titles of responsibility, there was a young man with an entirely different trajectory.

There was a man who wanted to create, to travel, to take massive risks, or to pursue a passion that the brutal reality of economic survival forced him to abandon.

The love between a father and a child is often heavy because it is laced with this quiet debt. Father's Day, then, is not just about saying "thank you" for the things given.

It is a somber, deeply reverent acknowledgment of the things lost. It is looking at the man who built your world and recognizing that the highest mountain you stand on was carved out of the valley of his forgotten self.

Happy Father's Day.

By: Mar Andre C. Buhisan
Graphics by: Krystel Carpentero`
  },
  {
    id: 2,
    title: "Araw sa pag-sigaw ng kalayaan",
    category: "NEWS",
    excerpt: "Taon-taon, tila may sinusunod tayong tradisyon tuwing sasapit ang ika-12 ng Hunyo.",
    author: "Mar Andre C. Buhisan",
    date: "June 12, 2026",
    image: kalayaanImg,
    color: "from-emerald-900 to-slate-900",
    content: `Taon-taon, tila may sinusunod tayong tradisyon tuwing sasapit ang ikaw 12 ng Hunyo.

Sinasabay ang tingin sa pagtaas ng watawat, sinasabayan ang ritmo ng Lupang Hinirang, at muling binabalikan sa isip ang makasaysayang bintana sa Kawit, Cavite.

Ngunit mahigit isang siglo na ang lumipas, 128 taon upang isipin na tayo ay Pinoy ay hindi Pinoy lamang.

By: Mar Andre C. Buhisan
Graphics by: Krystel Carpentero`
  },
  {
    id: 3,
    title: "This world is nothing without you",
    category: "EDITORIAL",
    excerpt: "Who am I without the women in my life? A reflection on the value, resilience, and worth of every woman.",
    author: "Gwen S. Epe",
    date: "March 8, 2026",
    image: womenImg,
    color: "from-purple-900 to-slate-900",
    content: `Who am I without the women in my life?

Who are you without a woman?

Have you ever asked the same questions to yourself?

I can't help but reflect on how valuable women really are. And no, it is not a statement to claim that women are above other genders, nor that women are of more worth than others, but it is a truth that culture and society fail to recognize. Every day, women walk through life as if they face hell. Sexism is everywhere, like a bullet that penetrates deeply, paralyzing women to do what they are willing and able to do. Then comes misogyny, the agonizing pain of intense prejudice against women, the one that does not just penetrate, but it crushes them into ashes.

I've heard many people asking where gender equality is if women are the only ones being celebrated, and this sentiment alone is a testament to why women are worthy of this celebration. This day should not be bothersome to many because, clearly, women have been fighting for their rights for centuries, and the battle hasn't been won yet.

In an ideal world, I imagine women as being recognized not solely because they are victims of societal and cultural structures that perpetuate gender-based violence and inequality. I imagine women being recognized not just because they are resilient enough to stand tall, to fight, to speak up, to prove to everyone that they are also human.

Dear woman, you are not just a victim, you are a victor. You are deserving of this celebration not just because you showed up with strength, but far more than that, you are YOU.

This world is nothing without you.

Karapat-dapat ka, tayo, mga babae, na ipagdiriwang hindi dahil babae lang tayo, inaabuso, minaltrato, dinurog ang dignidad at pagkatao; karapat-dapat tayong ipagdiriwang dahil babae tayo. May Karapatan. May paninindigan. May pangarap. May silbi. May puso. May buhay.

By: Gwen S. Epe`
  },
  {
    id: 4,
    title: "Message from our Editor-in-Chief",
    category: "EDITORIAL",
    excerpt: "First and foremost, to St. Michael's College of Iligan, Inc., my deepest and most heartfelt gratitude.",
    author: "Ajebah Mairajna M. Saruang",
    date: "2026",
    image: eicImg,
    color: "from-indigo-900 to-slate-900",
    content: `First and foremost, to St. Michael's College of Iligan, Inc., my deepest and most heartfelt gratitude. Thank you for becoming more than just an institution, for being a place where silent dreams are given a chance to grow. I came into this space unsure, hesitant, and full of doubt, yet you allowed me to stay, to learn, and to slowly become someone I never thought I could be. You gave me more than opportunities—you gave me trust, you gave me space, and most importantly, you gave me belief.

I did not begin as a writer, nor as an official member of the publication. I started as someone who simply stayed; someone who found comfort in a small office, who helped in quiet ways, who chose to be present even when I felt like I did not belong. What I thought was just passing time slowly turned into purpose.

To the entire Michaelite community, especially to the students who aspire or are thinking of joining Banwag, I want you to know this: you do not have to feel completely ready to begin. Sometimes, all it takes is showing up. You just have to be willing.

Being part of Banwag is more than just writing; it is about choosing to stay, choosing to grow, and choosing to give your voice not only for yourself, but for others. It is about turning doubt into courage, silence into stories, and small beginnings into something meaningful.

And if there is one thing this journey has taught me, it is this: sometimes, all you have to do is stay, and one day, you will realize that the place you once quietly belonged to has already become a place where you truly matter.

I am Ajebah Mairajna M. Saruang, your Editor-in-Chief, signing off. Thank you and Assalamu Alaikum!`
  },
  {
    id: 5,
    title: "Miss Buru-un 2026 Winner",
    category: "FEATURE",
    excerpt: "Congratulations, Queen Ericka Rain Chavez, crowned Miss Buru-un 2026 Grand Winner from the College of Nursing.",
    author: "Avin Godson Uy",
    date: "May 9, 2026",
    image: missBuruunImg,
    color: "from-rose-900 to-slate-900",
    content: `Yesterday, May 8, 2026, the Michaelite community proudly celebrated the victory of our fellow Michaelite, Ericka Rain Chavez from the College of Nursing, for being crowned Miss Buru-un 2026 Grand Winner!

Your achievement is a reflection of your grace, confidence, intelligence, and determination. You have truly inspired many through your outstanding performance. Your victory brings pride and honor not only to Brgy. Buru-un, but also to the entire Michaelite community.

May you continue to shine, inspire others, and use your platform to uplift and empower the community around you.

Congratulations once again, Queen!

A true Michaelite exemplifying the values of Faith, Excellence, and Service.

Photo Credits: MISS BURU-UN 2026
By: Avin Godson Uy`
  },
  {
    id: 6,
    title: "BANWAG Wins Best Campus Publication Award",
    category: "ACHIEVEMENT",
    excerpt: "The editorial team's dedication to truth and quality journalism was recognized among peers at the Regional Press Conference.",
    author: "Editorial Board",
    date: "2025",
    image: undefined,
    color: "from-amber-900 to-slate-900",
    content: `The Banwag Publication has been awarded Best Campus Publication at the Regional Campus Press Conference, recognizing our team's outstanding commitment to quality, truth, and student-centered journalism.

This recognition belongs to every student who has contributed to our pages — every late night spent editing, every story chased, every photograph taken.

We accept this award not as a final destination, but as a reminder of the standard we hold ourselves to. We will continue to serve the SMC community with honesty and dedication.

Thank you to our moderator, our advisers, and the entire SMC administration for their unwavering support.`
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
