"use client";

import {
  Award,
  Braces,
  BrainCircuit,
  Cpu,
  ExternalLink,
  Layers,
  Route,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { Post, PostCategory } from "@/data/types";
import { usePortfolio } from "@/components/portfolio-context";
import { GitHubIcon } from "@/components/ui/BrandIcons";

export const categoryIcons: Record<PostCategory, LucideIcon> = {
  "Full Stack": Layers,
  "AI / ML": BrainCircuit,
  "Web App": Braces,
  "IoT / ESP32": Cpu,
  Certification: Award,
  Achievement: Trophy,
  Journey: Route,
};

const overlayLink =
  "flex size-8 items-center justify-center rounded-full bg-white/15 transition hover:scale-110 hover:bg-white hover:text-ink sm:size-10";

export function PostTile({ post }: { post: Post }) {
  const { openPost } = usePortfolio();
  const Icon = categoryIcons[post.category];
  const cover = post.images[0];

  return (
    <article className="group relative aspect-square overflow-hidden bg-surface sm:rounded-lg">
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        sizes="(min-width: 975px) 310px, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <span className="absolute right-1.5 top-1.5 rounded-md bg-black/55 p-1 backdrop-blur sm:right-2 sm:top-2 sm:p-1.5">
        <Icon className="size-3.5 sm:size-4" aria-label={post.category} />
      </span>
      <button
        type="button"
        onClick={() => openPost(post.id)}
        aria-label={`Open ${post.title}`}
        className="absolute inset-0 z-10 focus-visible:outline-offset-[-4px]"
      />
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-black/70 p-2 text-center opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 group-has-focus-visible:opacity-100 sm:gap-3">
        <div className="translate-y-3 transition-transform duration-500 group-hover:translate-y-0 group-has-focus-visible:translate-y-0">
          <p className="text-xs font-bold sm:text-lg">{post.title}</p>
          <p className="hidden text-xs text-zinc-300 sm:block">{post.category}</p>
        </div>
        <div className="invisible flex gap-2 group-hover:visible group-hover:*:pointer-events-auto group-has-focus-visible:visible group-has-focus-visible:*:pointer-events-auto">
          {post.repo && (
            <a href={post.repo} target="_blank" rel="noreferrer" aria-label={`${post.title} on GitHub`} className={overlayLink}>
              <GitHubIcon className="size-4 sm:size-5" />
            </a>
          )}
          {post.demo && (
            <a href={post.demo} target="_blank" rel="noreferrer" aria-label={`${post.title} live demo`} className={overlayLink}>
              <ExternalLink className="size-4 sm:size-5" />
            </a>
          )}
          {post.kind === "project" && !post.repo && (
            <span title="Repository coming soon" className={`${overlayLink} opacity-40`}>
              <GitHubIcon className="size-4 sm:size-5" />
            </span>
          )}
          {post.kind === "project" && !post.demo && (
            <span title="Demo not published" className={`${overlayLink} opacity-40`}>
              <ExternalLink className="size-4 sm:size-5" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
