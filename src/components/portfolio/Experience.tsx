import { useState } from "react";
import { Building2, Calculator, Calendar, MapPin, Settings2, Truck } from "lucide-react";
import { experience } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AnimatedNumber } from "./AnimatedNumber";
import { Card, Reveal, SectionTitle } from "./primitives";

const icons = { ops: Settings2, logistics: Truck, finance: Calculator } as const;

export function Experience() {
  const [tab, setTab] = useState<string>("ops");
  const current = experience.groups.find((g) => g.key === tab) ?? experience.groups[0];
  return (
    <section id="experience" className="bg-secondary/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionTitle
            first="Professional"
            accent="Experience"
            sub="Hands-on exposure to the daily operations of a sales business."
          />
        </Reveal>
        <Reveal delay={100}>
          <Card className="overflow-hidden p-0 sm:p-0">
            <div className="grid gap-6 bg-foreground p-6 text-background sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div className="flex min-w-0 items-start gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <Building2 className="h-7 w-7" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-2xl font-extrabold sm:text-3xl">{experience.role}</h3>
                  <p className="text-lg font-semibold text-primary">{experience.company}</p>
                  <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm opacity-80">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {experience.place}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {experience.period}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
              {experience.highlights.map((h) => (
                <div key={h.label} className="bg-card p-5 text-center">
                  <p className="text-3xl font-extrabold text-primary">
                    {h.value.includes("–") ? (
                      <>
                        <AnimatedNumber value={Number(h.value.split("–")[0])} />–
                        <AnimatedNumber value={Number(h.value.split("–")[1])} />
                      </>
                    ) : (
                      <AnimatedNumber value={100} suffix="+" />
                    )}
                  </p>
                  <p className="text-sm font-medium text-muted-foreground">{h.label}</p>
                </div>
              ))}
            </div>
            <div className="p-6 sm:p-8">
              <ol
                aria-label="Order processing workflow"
                className="mb-7 grid grid-cols-2 gap-3 border-b border-dashed border-border pb-6 sm:grid-cols-4"
              >
                {[
                  "Order entry",
                  "Record updates",
                  "Shipment coordination",
                  "Delivery follow-up",
                ].map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-2 text-sm font-semibold text-body"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-primary">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <div role="tablist" aria-label="Experience areas" className="flex flex-wrap gap-2">
                {experience.groups.map((g) => {
                  const Icon = icons[g.key];
                  const on = g.key === tab;
                  return (
                    <Button
                      variant="ghost"
                      key={g.key}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setTab(g.key)}
                      className={cn(
                        "inline-flex h-auto items-center gap-2 whitespace-normal rounded-full px-4 py-2 text-sm font-bold transition-all",
                        on
                          ? "bg-primary text-primary-foreground shadow-lift"
                          : "bg-secondary text-foreground hover:bg-accent",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {g.title}
                    </Button>
                  );
                })}
              </div>
              {current && (
                <ul
                  key={current.key}
                  role="tabpanel"
                  className="animate-rise mt-6 grid gap-3 md:grid-cols-3"
                >
                  {current.points.map((p) => (
                    <li
                      key={p}
                      className="rounded-2xl border border-border bg-secondary p-4 text-body transition-transform hover:-translate-y-1"
                    >
                      <span className="mb-2 block h-1.5 w-8 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
