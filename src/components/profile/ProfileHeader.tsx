"use client";

import { FileText, Mail, MapPin, Send } from "lucide-react";
import { experience } from "@/data/career";
import { projects } from "@/data/posts";
import { profile } from "@/data/profile";
import { skillCount } from "@/data/skills";
import { usePortfolio, type TabId } from "@/components/portfolio-context";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { button, iconButton } from "@/components/ui/styles";
import { StoryAvatar } from "./StoryAvatar";

const stats: { label: string; value: number; tab: TabId }[] = [
  { label: "Projects", value: projects.length, tab: "projects" },
  { label: "Skills", value: skillCount, tab: "skills" },
  { label: "Experience", value: experience.length, tab: "experience" },
];

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

function ResumeButton() {
  return (
    <a
      href={profile.resumeUrl}
      target="_blank"
      rel="noreferrer"
      className={`${button.primary} flex-1 whitespace-nowrap sm:flex-none`}
    >
      <FileText className="size-4" /> View Resume
    </a>
  );
}

export function ProfileHeader() {
  const { selectTab, openContact } = usePortfolio();

  return (
    <header className="profile-grid px-4 pt-6 sm:px-0 sm:pt-10">
      <div className="animate-rise self-center sm:self-start sm:justify-self-center [grid-area:avatar]">
        <StoryAvatar />
      </div>

      <div className="min-w-0 animate-rise [grid-area:title]" style={delay(60)}>
        <h1 className="truncate text-2xl font-extrabold tracking-tight sm:text-3xl">
          {profile.name}
        </h1>
        <p className="font-mono text-sm text-muted">@{profile.username}</p>
      </div>

      <div
        className="flex animate-rise items-center gap-2 [grid-area:actions] sm:justify-end"
        style={delay(120)}
      >
        <ResumeButton />
        <button type="button" onClick={openContact} className={`${button.secondary} flex-1 whitespace-nowrap sm:flex-none`}>
          <Send className="size-4" /> Contact Me
        </button>
      </div>

      <ul
        className="flex animate-rise justify-around self-center [grid-area:stats] sm:justify-start sm:gap-10"
        style={delay(180)}
      >
        {stats.map((stat) => (
          <li key={stat.label}>
            <button
              type="button"
              onClick={() => selectTab(stat.tab)}
              className="group flex flex-col items-center rounded-lg px-1 sm:flex-row sm:gap-1.5"
            >
              <span className="text-xl font-bold sm:text-lg">
                <AnimatedNumber value={stat.value} />
              </span>
              <span className="text-xs text-muted transition-colors group-hover:text-accent sm:text-base">
                {stat.label}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="animate-rise space-y-1.5 text-sm [grid-area:bio] sm:text-[15px]" style={delay(240)}>
        <p className="font-semibold">
          <span className="text-gradient">{profile.headline}</span>
        </p>
        <p className="text-zinc-300">Currently with the {profile.currently}.</p>
        <p className="flex items-center gap-1.5 text-muted">
          <MapPin className="size-4" aria-hidden="true" /> {profile.location}
        </p>
        <div className="flex gap-2 pt-2">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconButton}>
            <GitHubIcon className="size-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconButton}>
            <LinkedInIcon className="size-5" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className={iconButton}>
            <Mail className="size-5" />
          </a>
        </div>
      </div>
    </header>
  );
}
