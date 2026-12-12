import { useState } from "react";
import { BarChart3, ChevronDown, Compass, Megaphone, Sparkles, Wrench } from "lucide-react";
import { skills } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, SectionTitle } from "./primitives";

const icons = [Wrench, Sparkles, Compass, Megaphone];

export function Skills() {
  const [open, setOpen] = useState<string[]>(skills.map((skill) => skill.key));

  const toggle = (key: string) => {
    setOpen((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key],
    );
  };

  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionTitle
            first="Skills &"
            accent="Expertise"
            sub="Tools I use, strengths I bring and functional areas I am building towards."
          />
        </Reveal>
        <div className="grid items-start gap-5 md:grid-cols-2">
          {skills.map((group, index) => {
            const Icon = icons[index] ?? BarChart3;
            const expanded = open.includes(group.key);
            const panelId = `skills-${group.key}`;
            return (
              <Reveal key={group.key} delay={index * 70}>
                <article
                  className={cn(
                    "overflow-hidden rounded-3xl border bg-card shadow-card transition-all duration-300",
                    expanded ? "border-primary/35" : "border-border hover:border-primary/30",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => toggle(group.key)}
                    className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                  >
                    <span
                      className={cn(
                        "grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-colors",
                        expanded
                          ? "bg-primary text-primary-foreground"
                          : "bg-accent text-accent-foreground",
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xl font-extrabold text-foreground">
                        {group.title}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {group.note} · {group.items.length} areas
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-primary transition-transform duration-300",
                        expanded && "rotate-180",
                      )}
                    />
                  </button>
                  <div id={panelId} hidden={!expanded} className="px-5 pb-6 sm:px-6">
                    <div className="flex flex-wrap gap-2 border-t border-dashed border-border pt-5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-border bg-secondary px-3.5 py-2 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-accent"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={160}>
          <p className="mx-auto mt-7 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            Functional interests describe the direction of my learning and career development, not
            additional professional certifications.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
