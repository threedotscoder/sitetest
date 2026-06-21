import banwagLogo from "@assets/image_1782028053877.png";

export default function AboutSection() {
  return (
    <section className="py-16 bg-white border-y border-border" data-testid="about-section">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 items-start">
          <div className="shrink-0 flex flex-col items-center md:items-start gap-3">
            <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-amber-50 to-blue-50 flex items-center justify-center shadow-md border border-amber-100">
              <img
                src={banwagLogo}
                alt="The Banwag Publication"
                className="w-20 h-20 object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-3xl md:text-4xl font-black text-foreground leading-tight">
              Know About Us
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
              Banwag is the official student publication of St. Michael's College of Iligan, Inc.
              We are committed to delivering truthful, relevant, and student-centered journalism.
              Guided by faith and grounded in truth, we amplify voices that matter.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
              Our team of dedicated student writers, editors, and photographers work to keep the
              SMC community informed, inspired, and engaged — one story at a time.
            </p>
            <div className="flex flex-wrap gap-4 mt-2">
              <a
                href="#"
                className="px-6 py-2.5 bg-primary text-primary-foreground text-sm font-bold tracking-wide rounded-full hover:opacity-90 transition-opacity"
              >
                About Us
              </a>
              <a
                href="#"
                className="px-6 py-2.5 border border-primary text-primary text-sm font-bold tracking-wide rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
