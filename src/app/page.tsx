import { getGithubUserStats } from "@/lib/githubStats";
import HomeContent from "./HomeContent";

export default async function Home() {
  const githubStats = await getGithubUserStats();

  return (
    <main className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
      <HomeContent githubStats={githubStats} />
    </main>
  );
}
