"use client";

import { motion } from "framer-motion";
import { Briefcase, FolderGit2, Grid3x3, Sparkles, UserRound, type LucideIcon } from "lucide-react";
import type { KeyboardEvent } from "react";
import { tabIds, type TabId } from "@/components/portfolio-context";

const tabs: Record<TabId, { label: string; icon: LucideIcon }> = {
  posts: { label: "Posts", icon: Grid3x3 },
  projects: { label: "Projects", icon: FolderGit2 },
  about: { label: "About Me", icon: UserRound },
  experience: { label: "Experience", icon: Briefcase },
  skills: { label: "Skills", icon: Sparkles },
};

type Props = { active: TabId; onSelect: (tab: TabId) => void };

export function ProfileTabs({ active, onSelect }: Props) {
  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = tabIds[(tabIds.indexOf(active) + step + tabIds.length) % tabIds.length];
    onSelect(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Profile sections"
      onKeyDown={onKeyDown}
      className="sticky top-14 z-30 flex border-y border-white/10 bg-ink/80 backdrop-blur-xl"
    >
      {tabIds.map((id) => {
        const { label, icon: Icon } = tabs[id];
        const selected = id === active;
        return (
          <button
            key={id}
            id={`tab-${id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={selected ? `panel-${id}` : undefined}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelect(id)}
            className={`relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-semibold uppercase tracking-wide transition-colors sm:flex-row sm:justify-center sm:gap-2 sm:py-4 sm:text-xs sm:tracking-widest ${
              selected ? "text-white" : "text-muted/70 hover:text-zinc-200"
            }`}
          >
            <Icon className="size-[18px] sm:size-4" aria-hidden="true" />
            {label}
            {selected && (
              <motion.span
                layoutId="tab-indicator"
                className="absolute inset-x-2 -top-px h-0.5 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-violet-500"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
