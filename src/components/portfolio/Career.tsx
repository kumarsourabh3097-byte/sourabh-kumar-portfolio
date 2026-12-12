import {
  ArrowUpRight,
  Boxes,
  Building2,
  Megaphone,
  PackageSearch,
  ShoppingCart,
  Store,
  Target,
} from "lucide-react";
import { career, profile } from "@/content/portfolio";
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
              Pursuing Operations and Supply Chain Management, grounded in practical order processing,
              logistics coordination and financial operations experience.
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
                  Primary direction
                </p>
                <h3 className="mt-2 text-3xl font-extrabold leading-tight text-foreground">
                  {profile.primaryDirection}
                </h3>
                <p className="mt-3 max-w-lg text-body">
                  Roles where I can grow in process improvement, operational coordination and
                  analytical problem-solving.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {career.primaryRoles.map((role) => (
                    <li
                      key={role}
                      className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-bold text-foreground"
                    >
                      <Target className="h-4 w-4 shrink-0 text-primary" />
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
                Complementary business interests
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-foreground">
                {profile.secondary}
              </h3>
              <p className="mt-3 text-body">
                My sales activation project and academic learning in marketing help me understand
                customer preferences alongside business operations. These are secondary interests,
                supporting my operations-focused career direction.
              </p>
              <p className="mt-5 text-sm font-semibold text-muted-foreground">
                Related areas of interest, not my primary career targets
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {career.secondaryRoles.map((role) => (
                  <Chip key={role}>{role}</Chip>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="mt-6 grid gap-6 rounded-3xl border border-background/10 bg-background/5 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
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
            <div className="lg:border-l lg:border-background/10 lg:pl-8">
              <div className="flex items-center gap-2">
                <ArrowUpRight className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-extrabold">Organisations of interest</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {career.organisations.map((organisation) => (
                  <span
                    key={organisation}
                    className="rounded-full border border-background/15 px-4 py-2 text-sm font-bold"
                  >
                    {organisation}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-background/60">
                Aspirational employers and sectors, not previous work associations.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
