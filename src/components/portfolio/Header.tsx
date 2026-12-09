import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navItems } from "@/content/portfolio";
import { cn } from "@/lib/utils";

export function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const n of navItems) {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-all duration-300", scrolled ? "border-border bg-background/85 backdrop-blur-md" : "border-transparent bg-transparent")}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="text-xl font-extrabold text-primary">Sourabh K</a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={cn("relative rounded-full px-3 py-2 text-sm font-semibold transition-colors", active === n.id ? "text-primary" : "text-foreground hover:text-primary")}
              >
                {n.label}
                <span className={cn("absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded bg-primary transition-transform duration-300", active === n.id ? "scale-x-100" : "scale-x-0")} />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="grid h-10 w-10 place-items-center rounded-full border border-primary text-primary transition-transform hover:rotate-12 hover:scale-105">
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="animate-rise border-t border-border bg-background px-5 py-3 lg:hidden">
          {navItems.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)} className={cn("block rounded-xl px-3 py-2.5 font-semibold", active === n.id ? "bg-accent text-accent-foreground" : "text-foreground")}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
