import { BookOpen, IndianRupee, MessagesSquare, ShoppingBag } from "lucide-react";
import { Card, Chip, Reveal, SectionTitle } from "./primitives";

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionTitle first="Projects &" accent="Research" />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <Card className="group relative h-full overflow-hidden hover:-translate-y-1.5 hover:shadow-lift">
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary-soft/60 transition-transform duration-500 group-hover:scale-110"
              />
              <div className="relative">
                <div className="flex flex-wrap gap-2">
                  <Chip>Sales Activation</Chip>
                  <Chip>Lovely Professional University</Chip>
                  <Chip>September 2026</Chip>
                </div>
                <h3 className="mt-5 text-3xl font-extrabold text-foreground">
                  RUHZAN – <span className="text-primary">Fragrance Sales Activation</span>
                </h3>
                <div className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-lift">
                  <IndianRupee className="h-8 w-8" />
                  <div>
                    <p className="text-3xl font-extrabold leading-none">₹12,000</p>
                    <p className="text-sm font-semibold opacity-90">revenue generated</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-body">
                  <li className="flex gap-3">
                    <ShoppingBag className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    Generated ₹12,000 in revenue through direct sales and promotional activities for
                    RUHZAN attar and roll-on perfumes.
                  </li>
                  <li className="flex gap-3">
                    <MessagesSquare className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    Applied customer engagement, product pitching, persuasion and understanding
                    consumer preferences.
                  </li>
                </ul>
              </div>
            </Card>
          </Reveal>
          <Reveal delay={120}>
            <Card className="group h-full hover:-translate-y-1.5 hover:shadow-lift">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-foreground transition-transform group-hover:-rotate-6">
                <BookOpen className="h-7 w-7" />
              </span>
              <p className="mt-5 text-sm font-bold uppercase tracking-wider text-primary">
                Book Chapter · Corporate Finance
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-foreground">
                “Sources of Finance and Capital Structure of MRF Limited.”
              </h3>
              <p className="mt-4 text-body">
                An academic research contribution in the area of corporate finance.
              </p>
              <div className="mt-6">
                <Chip>Research &amp; Publication</Chip>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
