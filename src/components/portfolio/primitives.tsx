import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={cn("reveal", shown && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  first,
  accent,
  sub,
}: {
  first: string;
  accent: string;
  sub?: string;
}) {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {first} <span className="text-primary">{accent}</span>
      </h2>
      {sub && <p className="mx-auto mt-3 max-w-xl text-body">{sub}</p>}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-card p-6 shadow-card transition-all duration-300 sm:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-sm font-semibold text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function DashedCurve({ className, d }: { className?: string; d: string }) {
  return (
    <svg
      aria-hidden
      className={cn("pointer-events-none absolute left-0 w-full", className)}
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d={d}
        className="animate-dash stroke-primary/60"
        strokeWidth="2.5"
        strokeDasharray="14 12"
      />
    </svg>
  );
}
