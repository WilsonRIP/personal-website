import Link from "next/link";
import { SiDiscord, SiGithub, SiTwitch, SiX, SiYoutube } from "react-icons/si";
import type { IconType } from "react-icons";
import { socialLinks } from "../data/socials";
import Logo from "./Logo";

const socialIcons: Record<string, IconType> = {
  Twitter: SiX,
  Discord: SiDiscord,
  YouTube: SiYoutube,
  GitHub: SiGithub,
  Twitch: SiTwitch,
};

const columns = [
  {
    title: "Work",
    links: [
      { name: "Projects", url: "/projects" },
      { name: "Websites", url: "/my-websites" },
      { name: "Showcase", url: "/showcase" },
      { name: "Store", url: "/store" },
    ],
  },
  {
    title: "About",
    links: [
      { name: "About me", url: "/about" },
      { name: "Resume", url: "/resume" },
      { name: "Contact", url: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy", url: "/privacy" },
      { name: "Terms", url: "/terms-of-service" },
      { name: "Cookies", url: "/cookie-policy" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  // Links without a real destination ("#") are left out rather than shown dead.
  const socials = socialLinks.filter((s) => s.url !== "#");

  return (
    <footer className="mt-auto border-t bg-card">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Link href="/" aria-label="Wilson, home" className="-ml-1 inline-block rounded-lg p-1">
            <Logo />
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">
            Developer and content creator building small, useful websites and apps.
          </p>
          <ul className="flex flex-wrap gap-1" aria-label="Social links">
            {socials.map((s) => {
              const Icon = socialIcons[s.name];
              return (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {Icon ? <Icon className="size-[18px]" aria-hidden="true" /> : s.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-sm font-semibold">{col.title}</h2>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => (
                <li key={l.url}>
                  <Link href={l.url} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-[1120px] px-4 py-5 text-xs text-muted-foreground sm:px-6">
          &copy; {year} Wilson. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
