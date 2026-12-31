"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { stories } from "@/data/stories";
import { usePortfolio } from "@/components/portfolio-context";
import { storyIcons } from "@/components/story/icons";

export function AboutTab() {
  const { openStory } = usePortfolio();

  return (
    <div className="px-4 sm:px-0">
      <h2 className="sr-only">About me</h2>
      <ul className="grid gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
        {stories.map((story, index) => {
          const Icon = storyIcons[story.id];
          return (
            <motion.li
              key={story.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.09, duration: 0.55 }}
              whileHover={{ y: -6 }}
            >
              <button
                type="button"
                onClick={() => openStory(index)}
                className={`group relative flex h-full min-h-[25rem] w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b p-4 text-left ${story.tone}`}
              >
                <span className="flex items-center justify-between">
                  <span className="glass flex size-10 items-center justify-center rounded-full">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <Play className="size-4 opacity-50 transition group-hover:scale-125 group-hover:opacity-100" aria-hidden="true" />
                </span>
                <span className="mt-6 text-[11px] font-semibold uppercase tracking-widest text-white/60">
                  {story.label}
                </span>
                <span className="mt-1 text-xl font-extrabold leading-tight">{story.title}</span>
                <span className="mt-2 text-sm text-zinc-300">{story.body}</span>
                <span className="mt-auto space-y-1.5 pt-4">
                  {story.points.map((point) => (
                    <span key={point} className="block rounded-lg bg-black/30 px-2.5 py-1.5 text-xs text-zinc-200">
                      {point}
                    </span>
                  ))}
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
