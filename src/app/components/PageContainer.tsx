import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  /** Narrow column for long-form reading (legal pages, resume). */
  narrow?: boolean;
}

/** Page column shared by every route: same width and gutters as the header and footer. */
export default function PageContainer({ children, className, narrow = false }: PageContainerProps) {
  return (
    <main className={cn("mx-auto w-full px-4 pb-24 sm:px-6", narrow ? "max-w-3xl" : "max-w-[1120px]", className)}>
      {children}
    </main>
  );
}
