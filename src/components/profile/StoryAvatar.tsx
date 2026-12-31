"use client";

import Image from "next/image";
import { profile } from "@/data/profile";
import { usePortfolio } from "@/components/portfolio-context";

export function StoryAvatar() {
  const { openStory } = usePortfolio();

  return (
    <button
      type="button"
      onClick={() => openStory(0)}
      aria-label={`View ${profile.name}'s story`}
      className="group relative block size-24 shrink-0 rounded-full sm:size-40"
    >
      <span
        aria-hidden="true"
        className="story-gradient absolute -inset-1 animate-ring rounded-full opacity-95 group-hover:[animation-duration:2.5s]"
      />
      <span
        aria-hidden="true"
        className="story-gradient absolute -inset-1 rounded-full opacity-40 blur-xl transition-opacity duration-500 group-hover:opacity-70"
      />
      <span className="absolute inset-0.5 overflow-hidden rounded-full border-2 border-ink bg-surface">
        <Image
          src={profile.avatar}
          alt={profile.name}
          fill
          preload
          sizes="(min-width: 640px) 160px, 96px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </span>
    </button>
  );
}
