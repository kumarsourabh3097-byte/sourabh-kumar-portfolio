import { Boxes, Building2, Megaphone, PackageSearch, ShoppingCart, Store } from "lucide-react";
import { career } from "@/content/portfolio";
import { Card, Chip, Reveal, SectionTitle } from "./primitives";

const industryIcons = [ShoppingCart, PackageSearch, Store];

export function Career() {
  return (
    <section
      id="career"
      className="relative overflow-hidden bg-foreground py-20 text-background md:py-28"
    >
      <div
        aria-hidden
        className="animate-float absolute -left-16 bottom-10 h-40 w-40 rounded-[3rem] border-[2rem] border-primary/25 [--r:20deg]"
      />
      <div
        aria-hidden
        className="absolute right-[8%] top-16 h-20 w-20 rounded-full bg-primary/20"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.2em] text-primary">
              Looking ahead
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Career <span className="text-primary">Direction</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-background/70">
              Building towards a career where process thinking, coordination and business execution
              create value.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <Card className="relative h-full overflow-hidden border-background/10 bg-card/95">
              <div
                aria-hidden
                className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary-soft/45"
              />
              <div className="relative">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lift">
                  <Boxes className="h-7 w-7" />
                </span>
                <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
                  Professional focus
                </p>
                <h3 className="mt-2 text-3xl font-extrabold leading-tight text-foreground">
                  Operations &amp;
                  <br />
                  Supply Chain Management
                </h3>
                <p className="mt-3 max-w-lg text-body">
                  Roles where I can grow in process improvement, operational coordination and
                  analytical problem-solving.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {career.contributions.map((role) => (
                    <li
                      key={role}
                      className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-bold text-foreground"
                    >
                      <Boxes className="h-4 w-4 shrink-0 text-primary" />
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={100}>
            <Card className="h-full border-background/10 bg-card/95">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-foreground">
                <Megaphone className="h-7 w-7" />
              </span>
              <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
                Business perspective
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-foreground">
                Understanding the whole business
              </h3>
              <p className="mt-3 text-body">
                My Commerce background, business operations experience and MBA projects connect
                process coordination with financial analysis and customer understanding.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Marketing", "Consumer Behaviour", "Business Analytics"].map((role) => (
                  <Chip key={role}>{role}</Chip>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="mt-6 rounded-3xl border border-background/10 bg-background/5 p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-extrabold">Industries I want to explore</h3>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {career.industries.map((industry, index) => {
                  const Icon = industryIcons[index] ?? ShoppingCart;
                  return (
                    <div key={industry} className="rounded-2xl bg-background/5 p-4">
                      <Icon className="h-5 w-5 text-primary" />
                      <p className="mt-3 text-sm font-bold leading-snug">{industry}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
