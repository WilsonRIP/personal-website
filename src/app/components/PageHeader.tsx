import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/** Top of every inner page: eyebrow label, display title, short intro and optional actions. */
export default function PageHeader({ eyebrow, title, description, actions, className }: PageHeaderProps) {
  return (
    <header className={cn("relative space-y-4 pt-12 pb-10 sm:pt-16", className)}>
      <div className="bg-paper-grid pointer-events-none absolute inset-x-0 -top-12 -z-10 h-72" aria-hidden="true" />
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="text-display text-balance sm:text-[2.75rem]">{title}</h1>
      {description && <p className="max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">{description}</p>}
      {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
    </header>
  );
}
