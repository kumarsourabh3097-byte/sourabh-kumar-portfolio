import { Award, BadgeCheck, Crown, Medal, Shield, Trophy, Users } from "lucide-react";
import { awards, eyCerts, iimMedals, leadership } from "@/content/portfolio";
import { Card, Reveal, SectionTitle } from "./primitives";
import { AnimatedNumber } from "./AnimatedNumber";

const medalStyles = {
  Silver: "bg-secondary text-foreground",
  Bronze: "bg-accent text-accent-foreground",
} as const;

export function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden bg-secondary/60 py-20 md:py-28">
      <div
        aria-hidden
        className="absolute -right-20 top-20 h-64 w-64 rounded-full border-[2.5rem] border-primary/10"
      />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal>
          <SectionTitle
            first="Achievements &"
            accent="Certifications"
            sub="Milestones, leadership and continued learning beyond the classroom."
          />
        </Reveal>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <Trophy className="h-6 w-6" />
                </span>
                <h3 className="text-2xl font-extrabold text-foreground">
                  Awards &amp; Achievements
                </h3>
              </div>
              <div className="mt-7 space-y-4">
                {awards.map((award) => (
                  <article
                    key={`${award.place}-${award.year}`}
                    className="group flex gap-4 rounded-2xl border border-border bg-secondary p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card"
                  >
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-card text-lg font-extrabold text-primary shadow-card transition-transform group-hover:rotate-6">
                      <AnimatedNumber
                        value={Number.parseInt(award.place)}
                        suffix={award.place.replace(/\d/g, "")}
                      />
                    </span>
                    <div>
                      <p className="font-bold leading-snug text-foreground">
                        {award.year === "2019" ? (
                          <>
                            Position among <AnimatedNumber value={2000} suffix="+" /> students
                            during undergraduate studies
                          </>
                        ) : (
                          award.text
                        )}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-muted-foreground">
                        {award.org} <span className="text-primary">·</span> {award.year}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 border-t border-dashed border-border pt-7">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-extrabold text-foreground">Leadership</h3>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {leadership.map((role, index) => {
                    const Icon = index === 0 ? Shield : Crown;
                    return (
                      <article key={role.title} className="rounded-2xl bg-accent p-4">
                        <Icon className="h-5 w-5 text-accent-foreground" />
                        <p className="mt-3 font-extrabold text-foreground">{role.title}</p>
                        <p className="mt-1 text-sm text-body">{role.org}</p>
                        <p className="mt-1 text-xs font-bold text-primary">{role.period}</p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </Card>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={100}>
              <Card>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                      <Medal className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-xl font-extrabold text-foreground">IIM Bangalore</h3>
                      <p className="text-sm font-semibold text-muted-foreground">
                        SWAYAM Certifications &amp; Medals
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-primary-foreground">
                    2025
                  </span>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {iimMedals.map((cert) => (
                    <li
                      key={cert.course}
                      className="flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:border-primary/40"
                    >
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${medalStyles[cert.medal]}`}
                      >
                        <Award className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-primary">
                          {cert.medal} Medal
                        </p>
                        <p className="text-sm font-bold text-foreground">{cert.course}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>

            <Reveal delay={160}>
              <Card>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-foreground text-background">
                      <BadgeCheck className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-xl font-extrabold text-foreground">Ernst &amp; Young</h3>
                      <p className="text-sm font-semibold text-muted-foreground">
                        Professional Certificates
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-extrabold text-primary-foreground">
                    2026
                  </span>
                </div>
                <div className="mt-6 space-y-5">
                  {eyCerts.map((group) => (
                    <div key={group.group}>
                      <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
                        {group.group}
                      </p>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 rounded-xl bg-secondary px-3 py-2.5 text-sm font-semibold text-foreground"
                          >
                            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
