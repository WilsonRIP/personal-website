import { cn } from "@/lib/utils";

/** The wordmark: name with the signal-colored dot, matching the other sites. */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("text-lg font-bold tracking-[-0.06em] sm:text-xl", className)}>
      Wilson
      <span className="text-signal" aria-hidden="true">
        .
      </span>
    </span>
  );
}
