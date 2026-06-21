import { useEffect } from "react";
import { X, User } from "lucide-react";
import { cn } from "@/lib/utils";

export type ArticleData = {
  title: string;
  category: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  image?: string;
  gradientColor?: string;
};

type ArticleModalProps = {
  article: ArticleData | null;
  onClose: () => void;
};

export default function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      data-testid="modal-backdrop"
    >
      <div
        className="bg-background w-full max-w-3xl max-h-[90vh] rounded-2xl overflow-auto shadow-2xl animate-in slide-in-from-bottom-4 duration-300"
        onClick={(e) => e.stopPropagation()}
        data-testid="modal-content"
      >
        {/* Image / Hero */}
        <div className="relative w-full h-56 md:h-72 shrink-0">
          {article.image ? (
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className={cn("w-full h-full bg-gradient-to-br", article.gradientColor ?? "from-blue-900 to-slate-900")} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
            data-testid="modal-close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6">
            <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold tracking-widest uppercase rounded-full">
              {article.category}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl font-black leading-tight mb-4 text-foreground">
            {article.title}
          </h2>

          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
              <User className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">{article.author}</p>
              <p className="text-xs text-muted-foreground">{article.date}</p>
            </div>
          </div>

          <p className="text-base text-muted-foreground leading-relaxed mb-4 italic border-l-4 border-primary pl-4">
            {article.excerpt}
          </p>

          <div className="prose prose-sm max-w-none text-foreground/80 leading-relaxed whitespace-pre-line mt-6">
            {article.content}
          </div>
        </div>
      </div>
    </div>
  );
}
