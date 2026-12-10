import PageContainer from "@/app/components/PageContainer";
import PageHeader from "@/app/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Suspense } from "react";
import { getGithubRepos } from "@/lib/github";
import { getGithubUserStats } from "@/lib/githubStats";
import ProjectsList from "./components/ProjectsList";
import ProjectsStats from "./components/ProjectsStats";
import { socialLinks } from "../data/socials";
import {
  ExternalLink,
  Code2,
} from "lucide-react";
import { SiGithub as Github } from "react-icons/si";

export const metadata = {
  title: "Projects",
  description: "Explore my GitHub repositories and projects",
};

// Simplified loading components
const ProjectsListSkeleton = () => (
  <div className="space-y-8">
    <div className="flex items-center space-x-3 mb-6">
      <div className="h-8 bg-muted rounded-lg w-48 animate-pulse"></div>
      <div className="h-6 w-8 bg-muted rounded-full animate-pulse"></div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-64 bg-card border rounded-lg shadow-sm animate-pulse">
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-muted rounded-full"></div>
              <div className="h-4 bg-muted rounded w-16"></div>
            </div>
            <div className="h-6 bg-muted rounded w-3/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-2/3"></div>
            </div>
            <div className="flex gap-4 pt-4">
              <div className="h-4 bg-muted rounded w-12"></div>
              <div className="h-4 bg-muted rounded w-12"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProjectsStatsSkeleton = () => (
  <div className="bg-card border rounded-lg shadow-sm overflow-hidden">
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div className="h-6 bg-muted rounded w-32"></div>
        <div className="h-4 bg-muted rounded w-24"></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-muted rounded-lg animate-pulse"></div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex gap-4 border-b border-border">
          <div className="h-8 bg-muted rounded w-24"></div>
          <div className="h-8 bg-muted rounded w-20"></div>
        </div>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-16 bg-muted rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default async function ProjectsPage() {
  // Server-side data fetching
  const repos = await getGithubRepos();
  const stats = await getGithubUserStats();

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Projects"
        title="Things I've built"
        description="Repositories from my GitHub, with the languages, stars and activity behind each one."
        actions={
          <>
            <Button asChild>
              <a href={socialLinks[3]?.url} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" /> GitHub profile <ExternalLink aria-hidden="true" />
              </a>
            </Button>
            <span className="inline-flex h-9 items-center gap-2 rounded-lg border bg-card px-3.5 text-sm text-muted-foreground">
              <Code2 className="size-4 text-primary" aria-hidden="true" />
              <span className="font-medium text-foreground tabular-nums">{repos.length}</span> public repos
            </span>
          </>
        }
      />
      <div className="space-y-16">
          {/* Projects List Section */}
      <section className="space-y-8">
        <Suspense fallback={<ProjectsListSkeleton />}>
          <ProjectsList initialRepos={repos} />
        </Suspense>
      </section>

      {/* Projects Stats Section */}
      {repos.length > 0 && (
        <section className="space-y-8">
          <Suspense fallback={<ProjectsStatsSkeleton />}>
            <ProjectsStats repos={repos} stats={stats} />
          </Suspense>
        </section>
      )}
        <p className="text-center text-sm text-muted-foreground">Data from the GitHub API.</p>
      </div>
    </PageContainer>
  );
}
