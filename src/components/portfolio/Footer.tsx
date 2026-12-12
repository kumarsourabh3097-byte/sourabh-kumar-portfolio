import { ArrowUp, Linkedin, Mail } from "lucide-react";
import { profile } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 text-center sm:flex-row sm:text-left">
        <div>
          <a href="#home" className="text-lg font-extrabold text-foreground">
            Sourabh <span className="text-primary">Kumar</span>
          </a>
          <p className="mt-1 text-sm text-muted-foreground">
            Operations · Supply Chain · Continuous Learning
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Sourabh Kumar"
            className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground transition-all hover:-translate-y-1 hover:border-primary hover:text-primary"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Sourabh Kumar on LinkedIn"
            className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground transition-all hover:-translate-y-1 hover:border-primary hover:text-primary"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:-translate-y-1"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
