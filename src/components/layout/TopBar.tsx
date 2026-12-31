"use client";

import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { usePortfolio } from "@/components/portfolio-context";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

const action = "rounded-full p-2 text-zinc-300 transition hover:bg-white/10 hover:text-white";

export function TopBar() {
  const { openContact } = usePortfolio();

  return (
    <nav aria-label="Primary" className="sticky top-0 z-40 h-14 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[61rem] items-center justify-between px-4">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 font-mono text-sm font-bold"
          aria-label="Back to top"
        >
          <span className="story-gradient size-2.5 rounded-full" />
          {profile.username}
        </button>
        <div className="flex items-center gap-1">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className={action}>
            <GitHubIcon className="size-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className={action}>
            <LinkedInIcon className="size-5" />
          </a>
          <button type="button" onClick={openContact} aria-label="Open contact form" className={action}>
            <Mail className="size-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
