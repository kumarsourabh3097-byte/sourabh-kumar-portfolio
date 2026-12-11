import { Compass, GraduationCap, Hourglass, Search, ShieldCheck, Sparkles } from "lucide-react";
import { bio, education, strengths, values } from "@/content/portfolio";
import { Card, Reveal } from "./primitives";

const strengthIcons = [Compass, Search, Hourglass, ShieldCheck];

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div
        aria-hidden
        className="absolute left-[8%] top-6 h-56 w-80 rounded-t-[8rem] bg-primary-soft/50"
      />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2">
        <Reveal>
          <Card className="h-full">
            <h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              About <span className="text-primary">Me</span>
            </h2>
            {bio.map((p) => (
              <p key={p.slice(0, 20)} className="mt-4 leading-relaxed text-body">
                {p}
              </p>
            ))}
            <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
              <span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">
                Primary · Operations &amp; Supply Chain
              </span>
              <span className="rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
                Secondary · Marketing &amp; Consumer Behaviour
              </span>
            </div>
            <h3 className="mt-8 text-lg font-bold text-foreground">Core strengths</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {strengths.map((s, i) => {
                const Icon = strengthIcons[i] ?? Compass;
                return (
                  <div
                    key={s.title}
                    className="group rounded-2xl bg-secondary p-4 transition-all hover:-translate-y-1 hover:shadow-card"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:rotate-6">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="mt-2 font-bold text-foreground">{s.title}</p>
                    <p className="text-sm text-body">{s.text}</p>
                  </div>
                );
              })}
            </div>
            <h3 className="mt-8 text-lg font-bold text-foreground">Values</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {values.map((v) => (
                <span
                  key={v}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-accent px-3 py-1 text-sm font-semibold text-accent-foreground"
                >
                  <Sparkles className="h-3.5 w-3.5" /> {v}
                </span>
              ))}
            </div>
          </Card>
        </Reveal>

        <Reveal delay={120}>
          <Card className="h-full">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Academic <span className="text-primary">Journey</span>
            </h2>
            <p className="mt-2 text-body">From commerce foundations to management education.</p>
            <ol className="relative mt-8 space-y-8 border-l-2 border-dashed border-primary/40 pl-8">
              {education.map((e) => (
                <li key={e.degree} className="relative">
                  <span className="absolute -left-[3.05rem] grid h-10 w-10 place-items-center rounded-full border-4 border-card bg-primary text-primary-foreground shadow-card">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div className="rounded-2xl bg-secondary p-5 transition-all hover:-translate-y-1 hover:shadow-card">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-card px-3 py-0.5 text-xs font-bold text-primary">
                        {e.period}
                      </span>
                      {e.current && (
                        <span className="text-xs font-bold uppercase tracking-wider text-primary">
                          ● Current
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-lg font-extrabold text-foreground">{e.degree}</p>
                    <p className="font-semibold text-body">{e.school}</p>
                    <p className="text-sm text-muted-foreground">{e.place}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
