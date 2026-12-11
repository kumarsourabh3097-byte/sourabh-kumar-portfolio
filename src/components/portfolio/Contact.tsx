import { ArrowUpRight, Download, Linkedin, Mail, Phone } from "lucide-react";
import resume from "@/assets/resume.pdf.asset.json";
import { profile } from "@/content/portfolio";
import { Card, Reveal } from "./primitives";

const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: profile.linkedin,
    icon: Linkedin,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden
        className="absolute left-[4%] top-20 h-24 w-24 rounded-full border-2 border-dashed border-primary/40"
      />
      <div
        aria-hidden
        className="animate-float absolute bottom-24 right-[5%] h-20 w-28 rounded-[2rem] bg-primary-soft/60 [--r:12deg]"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <Card className="relative overflow-hidden p-7 sm:p-10 lg:p-14">
            <div
              aria-hidden
              className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-primary-soft/55"
            />
            <div
              aria-hidden
              className="absolute -bottom-24 left-[38%] h-48 w-48 rounded-full border-[2rem] border-accent"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">
                  Let&apos;s connect
                </p>
                <h2 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
                  Open to learning.
                  <br />
                  <span className="text-primary">Ready to contribute.</span>
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-body">
                  If you would like to discuss operations, supply chain opportunities or my
                  professional journey, I would be glad to hear from you.
                </p>
                <a
                  href={resume.url}
                  download="Sourabh_Kumar_Resume.pdf"
                  className="group mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-primary-foreground shadow-lift transition-transform hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  Download Resume
                </a>
              </div>

              <div className="grid gap-3">
                {contactLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift sm:p-5"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                          {link.label}
                        </span>
                        <span className="mt-1 block break-all font-bold text-foreground">
                          {link.value}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </a>
                  );
                })}
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
