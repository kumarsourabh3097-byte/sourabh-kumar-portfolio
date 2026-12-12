import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import photo from "@/assets/sourabh-kumar.png.asset.json";
import resume from "@/assets/resume.pdf.asset.json";
import { profile } from "@/content/portfolio";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="portfolio-width grid items-center gap-14 md:grid-cols-[1.25fr_0.85fr]">
        <div className="animate-rise">
          <p className="eyebrow">MBA student · Lovely Professional University</p>
          <h1 className="editorial-title mt-7 text-6xl sm:text-7xl lg:text-[6.5rem]">Hello, I’m<br /><span className="text-primary">Sourabh Kumar.</span></h1>
          <div className="mt-7 max-w-xl border-l-2 border-accent pl-5">
            <p className="text-lg font-medium text-primary">{profile.primaryDirection}</p>
            <p className="mt-2 text-sm text-muted-foreground">Complementary interests · {profile.secondary}</p>
          </div>
          <p className="mt-6 max-w-lg text-base leading-7 text-body">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="action-link bg-primary text-primary-foreground">Explore My Work <ArrowUpRight className="size-4" /></a>
            <a href={resume.url} download="Sourabh_Kumar_Resume.pdf" className="action-link"><Download className="size-4" />Download Resume</a>
          </div>
          <a href="#about" className="mt-12 inline-flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted-foreground"><ArrowDown className="size-4" /> A little more about me</a>
        </div>
        <div className="animate-rise relative mx-auto w-full max-w-md" style={{ animationDelay: "150ms" }}>
          <div aria-hidden className="absolute -right-4 top-5 bottom-[-1rem] left-5 border border-accent" />
          <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
            <img src={photo.url} alt="Portrait of Sourabh Kumar in a navy LPU blazer" width={1086} height={1448} fetchPriority="high" className="h-full w-full object-cover object-top" />
          </div>
          <div className="relative mt-6 flex items-start justify-between gap-4 border-b border-border pb-4">
            <div><p className="text-sm font-semibold">Commerce foundations.<br />Management perspective.</p><p className="mt-2 text-xs text-muted-foreground">Ranchi → Phagwara</p></div>
            <span className="eyebrow text-right leading-5">Operations<br />Research<br />Business analysis</span>
          </div>
        </div>
      </div>
    </section>
  );
}
