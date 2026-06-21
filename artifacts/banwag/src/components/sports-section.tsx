import { User } from "lucide-react";
import { type ArticleData } from "@/components/article-modal";

const sportsArticles: (ArticleData & { id: number; color: string })[] = [
  {
    id: 1,
    title: "Wildcats Clinch Regional Basketball Championship",
    category: "BASKETBALL",
    excerpt: "A thrilling overtime victory secures the title for SMC's varsity team.",
    author: "Mark Gomez",
    date: "October 18, 2025",
    color: "from-orange-900 to-slate-900",
    content: `In a heart-stopping overtime finish, the SMC Wildcats claimed the Regional Basketball Championship, defeating their rivals by a single point in what many are calling the game of the decade.\n\nThe final minutes were nothing short of cinematic — tied at 68, with two seconds left on the clock, team captain Carlo Dizon launched a buzzer-beating floater that sent the crowd into a frenzy.\n\n"We trained for moments like this," Dizon said afterward. "Every drill, every practice — it was all for tonight."\n\nCoach Remy Bautista credited the team's resilience and camaraderie. "These boys never gave up. That's the SMC spirit."\n\nThe Wildcats now advance to the national championships scheduled next month.`
  },
  {
    id: 2,
    title: "SMC Swimmers Break Three Records at Inter-School Meet",
    category: "SWIMMING",
    excerpt: "Exceptional performances in freestyle and relay events highlight the weekend.",
    author: "Lisa Ocampo",
    date: "October 5, 2025",
    color: "from-cyan-900 to-slate-900",
    content: `The SMC swim team made waves at the Inter-School Aquatics Meet, shattering three long-standing records in the 100m freestyle, 200m backstroke, and 4x100m relay.\n\nLead swimmer Jasmine Uy clocked in at 54.3 seconds in the 100m freestyle, breaking the previous record by nearly a full second.\n\n"I didn't even know until I touched the wall and saw the scoreboard," Uy said, beaming. "I just swam my race."\n\nThe relay team — composed of Uy, Miguel Santos, Carla Tan, and Jerome Solis — also set a new benchmark, finishing nearly two seconds ahead of the previous best.\n\nThe team now sets its sights on the regional qualifiers next month.`
  },
  {
    id: 3,
    title: "Volleyball Team Advances to National Finals",
    category: "VOLLEYBALL",
    excerpt: "Straight-set dominance propels the women's team to the ultimate stage.",
    author: "Mark Gomez",
    date: "September 22, 2025",
    color: "from-fuchsia-900 to-slate-900",
    content: `The SMC Lady Wildcats volleyball team dominated the regional playoffs, sweeping all three matches in straight sets to secure their spot in the National Collegiate Volleyball Finals.\n\nSpearheaded by outside hitter Rhea Mendoza, who tallied 24 kills across the two-day tournament, the team displayed exceptional chemistry and tactical discipline.\n\n"We've been working on our blocking and serving game all season," said team captain Dana Villar. "It's paying off."\n\nCoach Ana Alcantara praised the team's focus: "Every player knew her role and executed it perfectly. I couldn't be prouder."\n\nThe nationals are set for November. The entire SMC community cheers them on.`
  },
  {
    id: 4,
    title: "COSAS Track and Field Athletes Earn National Medals",
    category: "ATHLETICS",
    excerpt: "Sprinters and jumpers bring home pride with podium finishes at the nationals.",
    author: "Carlos Rivera",
    date: "September 10, 2025",
    color: "from-yellow-900 to-slate-900",
    content: `SMC's track and field contingent returned from the National COSAS Meet with three medals — one gold and two silvers — a historic haul for the institution.\n\nRuby Labrador captured gold in the women's 400m hurdles, while Bryan Caballes and Angela Torres claimed silver in the men's long jump and women's 100m dash respectively.\n\n"I've dreamed of this since I was in Grade 7," said Labrador, clutching her gold medal. "SMC gave me the training ground to make it real."\n\nAthletics coordinator Jonard Espinoza said the results reflect years of patient development. "We're building a culture of excellence, one athlete at a time."\n\nThe school community gave the athletes a hero's welcome upon their return to Iligan City.`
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

type SportsSectionProps = {
  onOpenArticle: (article: ArticleData) => void;
};

export default function SportsSection({ onOpenArticle }: SportsSectionProps) {
  return (
    <section>
      <SectionHeader title="SPORTS" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {sportsArticles.map((article) => (
          <article
            key={article.id}
            onClick={() => onOpenArticle(article)}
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
