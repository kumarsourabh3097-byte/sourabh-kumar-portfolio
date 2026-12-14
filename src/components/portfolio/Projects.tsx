import { ArrowUpRight, BookOpen, MessagesSquare, ShoppingBag, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import product from "@/assets/ruhzan-products.jpeg.asset.json";
import paper from "@/assets/mrf-capital-structure.pdf.asset.json";
import { research } from "@/content/research";
import { AnimatedNumber } from "./AnimatedNumber";
import { ResearchCharts } from "./ResearchCharts";
import { Card, Chip, Reveal, SectionTitle } from "./primitives";

export function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionTitle
            first="Projects &"
            accent="Research"
            sub="From customer-facing business execution to comparative financial analysis."
          />
        </Reveal>
        <div className="space-y-8">
          <Reveal>
            <Card className="group overflow-hidden hover:shadow-lift">
              <article
                aria-labelledby="ruhzan-title"
                className="grid items-center gap-7 md:grid-cols-2"
              >
                <figure className="min-w-0">
                  <img
                    src={product.url}
                    alt="RUHZAN fragrance bottles and branded fabric packaging, including Choco Musk"
                    width={908}
                    height={768}
                    loading="lazy"
                    className="aspect-[908/768] w-full rounded-2xl object-contain transition-transform duration-700 group-hover:scale-[1.015]"
                  />
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    RUHZAN · Attar and roll-on fragrances
                  </figcaption>
                </figure>
                <div className="min-w-0">
                  <div className="flex flex-wrap gap-2">
                    <Chip>Project 01 · Sales Activation</Chip>
                    <Chip>2026</Chip>
                  </div>
                  <h3 id="ruhzan-title" className="mt-5 text-3xl font-extrabold text-foreground">
                    RUHZAN – <span className="text-primary">Fragrance Sales Activation</span>
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-muted-foreground">
                    Lovely Professional University
                  </p>
                  <div className="mt-5 border-l-4 border-primary bg-accent px-5 py-4">
                    <p className="text-4xl font-extrabold text-primary">
                      <AnimatedNumber value={research.revenue} prefix="₹" />
                    </p>
                    <p className="mt-1 text-sm font-semibold text-accent-foreground">
                      Approximate revenue · direct sales and promotion
                    </p>
                  </div>
                  <p className="mt-5 leading-relaxed text-body">
                    A practical sales activity involving customer engagement, product pitching and
                    promotional efforts for RUHZAN fragrances.
                  </p>
                  <h4 className="mt-5 font-bold text-foreground">My contribution &amp; learning</h4>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    Participated in direct sales and customer interaction, gaining practical
                    exposure to persuasion, product presentation and consumer preferences.
                  </p>
                </div>
                <ol
                  aria-label="Sales activation workflow"
                  className="grid gap-4 border-t border-dashed border-border pt-5 sm:grid-cols-3 md:col-span-2"
                >
                  {[
                    { label: "Customer engagement", icon: Users },
                    { label: "Product pitching & promotion", icon: MessagesSquare },
                    { label: "Direct sales · ₹12,000", icon: ShoppingBag },
                  ].map((step, index) => (
                    <li key={step.label} className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                        <step.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-muted-foreground">0{index + 1}</p>
                        <p className="text-sm font-bold text-foreground">{step.label}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            </Card>
          </Reveal>
          <Reveal delay={100}>
            <Card className="min-w-0 overflow-hidden">
              <article aria-labelledby="mrf-title">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    <Chip>Project 02 · Group Research</Chip>
                    <Chip>Corporate Finance I</Chip>
                    <Chip>{research.period}</Chip>
                  </div>
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
                <h3
                  id="mrf-title"
                  className="mt-5 max-w-4xl text-2xl font-extrabold leading-snug text-foreground sm:text-3xl"
                >
                  {research.title}
                </h3>
                <p className="mt-3 text-sm font-semibold text-muted-foreground">
                  Mittal School of Business, Lovely Professional University · Submitted{" "}
                  {research.submitted}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  <span className="font-bold text-foreground">Co-authors:</span>{" "}
                  {research.authors.join(" · ")}
                </p>
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  <div>
                    <h4 className="font-bold text-foreground">Research overview</h4>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      A five-year comparison of MRF’s financing sources, borrowing structure and
                      financial performance with Apollo Tyres, CEAT and JK Tyre. I contributed as a
                      co-author of this group assignment.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Methodology &amp; learning</h4>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      Secondary-data analysis of consolidated financial statements, annual reports
                      and corporate filings, using funds-flow analysis, financial ratios and DuPont
                      decomposition. The project connected financing decisions with operational
                      performance and financial risk.
                    </p>
                  </div>
                </div>
                <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
                  {[
                    {
                      label: "Internal funding · five years",
                      value: research.highlights.internalFunding,
                      suffix: "%",
                      decimals: 1,
                    },
                    {
                      label: "FY2026 total debt · ₹ crore",
                      value: research.highlights.totalDebt,
                      suffix: "",
                      decimals: 0,
                    },
                    {
                      label: "Average interest coverage",
                      value: research.highlights.averageCoverage,
                      suffix: "x",
                      decimals: 2,
                    },
                    {
                      label: "FY2026 return on equity",
                      value: research.highlights.roe2026,
                      suffix: "%",
                      decimals: 2,
                    },
                  ].map((metric) => (
                    <div key={metric.label} className="bg-secondary p-4 sm:p-5">
                      <p className="text-3xl font-extrabold text-primary">
                        <AnimatedNumber
                          value={metric.value}
                          decimals={metric.decimals}
                          suffix={metric.suffix}
                        />
                      </p>
                      <p className="mt-2 text-xs font-semibold leading-relaxed text-muted-foreground">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
                <ResearchCharts />
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-border pt-6">
                  <p className="max-w-2xl text-sm leading-relaxed text-body">
                    <span className="font-bold text-foreground">Key finding:</span> MRF relied
                    predominantly on internal funding while maintaining low leverage, linking
                    financial resilience with business performance.
                  </p>
                  <Button asChild className="h-auto rounded-full px-5 py-3">
                    <a href={research.publicationUrl ?? paper.url} target="_blank" rel="noreferrer">
                      View Research Paper <ArrowUpRight />
                    </a>
                  </Button>
                </div>
              </article>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
