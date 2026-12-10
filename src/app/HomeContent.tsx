import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, MonitorSmartphone, Server, Star } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { type GithubUserStats } from "@/lib/githubStats";

const focusAreas = [
  {
    icon: MonitorSmartphone,
    title: "Frontend",
    body: "React and Next.js interfaces that are quick, accessible and pleasant to use on any screen.",
  },
  {
    icon: Server,
    title: "Full stack",
    body: "APIs, payments and data layers wired up end to end, from the database to the checkout page.",
  },
  {
    icon: Code2,
    title: "Tools and games",
    body: "Small utilities, word games and experiments, built in the open and shipped as real websites.",
  },
];

const highlights = [
  { href: "/my-websites", title: "Websites", body: "Live sites I've built and run." },
  { href: "/projects", title: "Projects", body: "Repositories and what they do." },
  { href: "/showcase", title: "Showcase", body: "Interactive components to try." },
];

const formatNumber = (n: number) => new Intl.NumberFormat("en-US", { notation: "compact" }).format(n);

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-card p-4 sm:p-5">
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{value}</dd>
    </div>
  );
}

function GithubSection({ stats }: { stats: GithubUserStats }) {
  const languages = stats.topLanguages.slice(0, 5);
  const tiles = [
    { label: "Repositories", value: formatNumber(stats.totalRepos) },
    { label: "Stars earned", value: formatNumber(stats.totalStars) },
    { label: "Commits", value: stats.totalCommits ? formatNumber(stats.totalCommits) : "N/A" },
    { label: "Languages", value: String(stats.topLanguages.length) },
  ];

  return (
    <section aria-labelledby="github-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="eyebrow">On GitHub</p>
          <h2 id="github-heading" className="text-display">
            Activity at a glance
          </h2>
        </div>
        <Button asChild variant="outline">
          <a href="https://github.com/wilsonrip" target="_blank" rel="noopener noreferrer">
            <SiGithub aria-hidden="true" /> View profile <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>

      {stats.rateLimited && (
        <p className="text-sm text-muted-foreground">GitHub is rate limiting requests right now, so some numbers may be missing.</p>
      )}

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map((t) => (
          <StatTile key={t.label} {...t} />
        ))}
      </dl>

      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
        {languages.length > 0 && (
          <div className="rounded-xl border bg-card p-5">
            <h3 className="text-sm font-semibold">Most used languages</h3>
            <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
              {languages.map((l, i) => (
                <span key={l.name} style={{ width: `${l.percentage}%`, background: `var(--chart-${i + 1})` }} />
              ))}
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
              {languages.map((l, i) => (
                <li key={l.name} className="flex items-center gap-2">
                  <span className="size-2.5 shrink-0 rounded-full" style={{ background: `var(--chart-${i + 1})` }} aria-hidden="true" />
                  <span className="truncate">{l.name}</span>
                  <span className="ml-auto font-mono text-xs text-muted-foreground tabular-nums">{Math.round(l.percentage)}%</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {stats.mostStarredRepo?.name && (
          <a
            href={stats.mostStarredRepo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-secondary/40"
          >
            <span className="text-sm font-semibold">Most starred repository</span>
            <span className="mt-6 flex items-center justify-between gap-3">
              <span className="truncate font-mono text-base">{stats.mostStarredRepo.name}</span>
              <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="size-4 text-signal" aria-hidden="true" />
                {stats.mostStarredRepo.stars}
              </span>
            </span>
          </a>
        )}
      </div>
    </section>
  );
}

export default function HomeContent({ githubStats }: { githubStats: GithubUserStats }) {
  return (
    <div className="space-y-24 pb-24">
      <section className="relative">
        <div className="bg-paper-grid pointer-events-none absolute inset-x-0 -top-16 -z-10 h-[420px]" aria-hidden="true" />
        <div className="max-w-3xl space-y-6 pt-16 sm:pt-24 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">
          <p className="eyebrow">Developer &amp; content creator</p>
          <h1 className="text-hero text-balance">
            Hi, I&apos;m Luke Wilson. I build small, useful things for the web
            <span className="text-signal">.</span>
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            Websites, word games, tools and the occasional experiment. Most of them are live, and most of the code is open
            on GitHub.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg">
              <Link href="/my-websites">
                See my websites <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Get in touch</Link>
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="focus-heading" className="space-y-6">
        <div className="space-y-2">
          <p className="eyebrow">What I do</p>
          <h2 id="focus-heading" className="text-display">
            From idea to shipped site
          </h2>
        </div>
        <ul className="grid gap-3 md:grid-cols-3">
          {focusAreas.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-xl border bg-card p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-heading">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <GithubSection stats={githubStats} />

      <section aria-labelledby="explore-heading" className="space-y-6">
        <div className="space-y-2">
          <p className="eyebrow">Explore</p>
          <h2 id="explore-heading" className="text-display">
            Have a look around
          </h2>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {highlights.map((h) => (
            <li key={h.href}>
              <Link
                href={h.href}
                className="group flex h-full items-center justify-between gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-secondary/40"
              >
                <span>
                  <span className="block text-heading">{h.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{h.body}</span>
                </span>
                <ArrowRight
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
