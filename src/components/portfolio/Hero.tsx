import { ArrowRight, BarChart3, Boxes, Briefcase, Download, Megaphone, Truck } from "lucide-react";
import photo from "@/assets/sourabh-kumar.png.asset.json";
import resume from "@/assets/resume.pdf.asset.json";
import { profile } from "@/content/portfolio";
import { DashedCurve } from "./primitives";

const tagIcons = [Boxes, Truck, Briefcase, BarChart3, Megaphone];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-24 md:pt-28 md:pb-32">
      <div
        aria-hidden
        className="animate-float absolute -left-10 top-[58%] h-40 w-56 rounded-[2.5rem] bg-primary-soft/80 [--r:-8deg]"
      />
      <div
        aria-hidden
        className="animate-float absolute right-[6%] top-24 h-16 w-16 rounded-2xl bg-primary/20 [--r:18deg] [animation-delay:1.5s]"
      />
      <div
        aria-hidden
        className="animate-float absolute bottom-24 right-[30%] h-6 w-6 rounded-full bg-primary/50 [animation-delay:3s]"
      />
      <DashedCurve
        className="bottom-6 h-40"
        d="M0 120 C 300 60, 600 200, 900 130 S 1300 20, 1440 90"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-[1.1fr_1fr]">
        <div className="animate-rise order-2 md:order-1">
          <p className="text-lg font-semibold text-primary">Hello, I'm</p>
          <h1 className="mt-2 text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Sourabh <span className="text-primary">Kumar</span>
          </h1>
          <p className="mt-4 text-xl font-bold text-foreground sm:text-2xl">
            Building Business Understanding Through Operations, Analytics &amp; Execution.
          </p>
          <p className="mt-3 font-semibold text-primary">
            MBA Candidate · Operations &amp; Supply Chain Management
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-body">{profile.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {profile.tags.map((t, i) => {
              const Icon = tagIcons[i] ?? Boxes;
              return (
                <li
                  key={t}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-1.5 pr-3.5 text-sm font-semibold text-foreground shadow-card transition-transform hover:-translate-y-0.5"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#about"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground shadow-lift transition-transform hover:-translate-y-0.5"
            >
              Explore My Journey{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={resume.url}
              download="Sourabh_Kumar_Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 font-bold text-primary transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />{" "}
              Download Resume
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center md:order-2">
          <div
            className="animate-rise relative aspect-square w-72 sm:w-96 lg:w-[30rem]"
            style={{ animationDelay: "150ms" }}
          >
            <div className="absolute inset-0 rounded-full bg-primary-soft" />
            <div className="absolute -inset-4 rounded-full border-2 border-dashed border-primary/40 animate-[spin_40s_linear_infinite]" />
            <div className="animate-float absolute inset-0 overflow-hidden rounded-full [animation-duration:9s]">
              <img
                src={photo.url}
                alt="Portrait of Sourabh Kumar in a navy LPU blazer"
                fetchPriority="high"
                width={1086}
                height={1448}
                className="h-full w-full object-cover object-[center_18%]"
              />
            </div>
            <div className="absolute -bottom-2 left-0 rounded-2xl border border-border bg-card px-4 py-3 shadow-card sm:-left-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Experience
              </p>
              <p className="font-extrabold text-foreground">3+ yrs in business operations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
