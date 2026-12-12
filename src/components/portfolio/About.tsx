import { bio, profile } from "@/content/portfolio";
import { Reveal } from "./primitives";

const focus = [
  { title: "Operations", text: "Business processes, order management, coordination and operational efficiency.", label: "Primary career direction" },
  { title: "Marketing", text: "Consumer behaviour, customer engagement, brand communication and sales activation.", label: "Complementary interest" },
  { title: "Business Analysis", text: "Research, financial understanding and analytical tools to interpret business performance.", label: "Supporting business knowledge" },
];
export function About() {
  return (
    <section id="about" className="section-space border-y border-border bg-card">
      <div className="portfolio-width">
        <Reveal><div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div><p className="eyebrow">01 / About me</p><h2 className="editorial-title mt-5 text-5xl md:text-6xl">A little<br />about me.</h2><p className="mt-6 max-w-xs text-sm leading-6 text-muted-foreground">Currently pursuing<br /><span className="font-semibold text-primary">MBA · Mittal School of Business,<br />Lovely Professional University</span></p></div>
          <div>{bio.map((p) => <p key={p} className="mb-5 text-base leading-8 text-body">{p}</p>)}<a href="#career" className="mt-2 inline-block border-b border-primary pb-1 text-sm font-semibold text-primary">My career direction →</a><p className="mt-4 text-xs text-muted-foreground">Primary · {profile.primaryDirection}</p></div>
        </div></Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">{focus.map((item, i) => <Reveal key={item.title} delay={i*80}><article className="border-t border-border pt-6"><p className="eyebrow">{item.label}</p><h3 className="mt-4 text-2xl font-medium">{item.title}</h3><p className="mt-3 text-sm leading-7 text-body">{item.text}</p></article></Reveal>)}</div>
      </div>
    </section>
  );
}
