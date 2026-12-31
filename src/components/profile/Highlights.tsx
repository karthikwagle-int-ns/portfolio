"use client";

import { motion } from "framer-motion";
import { stories } from "@/data/stories";
import { usePortfolio } from "@/components/portfolio-context";
import { storyIcons } from "@/components/story/icons";

export function Highlights() {
  const { openStory } = usePortfolio();

  return (
    <ul className="no-scrollbar flex gap-5 overflow-x-auto px-4 py-6 sm:gap-10 sm:px-6 sm:py-8">
      {stories.map((story, index) => {
        const Icon = storyIcons[story.id];
        return (
          <motion.li
            key={story.id}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + index * 0.08, type: "spring", damping: 18 }}
          >
            <button
              type="button"
              onClick={() => openStory(index)}
              className="group flex w-16 flex-col items-center gap-2 sm:w-20"
            >
              <span className="rounded-full border border-white/20 p-[3px] transition duration-300 group-hover:-translate-y-1 group-hover:border-accent">
                <span
                  className={`flex size-14 items-center justify-center rounded-full bg-gradient-to-br sm:size-[68px] ${story.tone}`}
                >
                  <Icon className="size-6" aria-hidden="true" />
                </span>
              </span>
              <span className="text-xs text-zinc-300">{story.label}</span>
            </button>
          </motion.li>
        );
      })}
    </ul>
  );
}
