"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { projects } from "@/data/posts";
import type { Post } from "@/data/types";
import { usePortfolio } from "@/components/portfolio-context";
import { categoryIcons } from "@/components/posts/PostTile";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { Reveal } from "@/components/ui/Reveal";
import { chip } from "@/components/ui/styles";

function ProjectCard({ post }: { post: Post }) {
  const { openPost } = usePortfolio();
  const Icon = categoryIcons[post.category];
  const cover = post.images[0];

  return (
    <article className="group glass flex h-full flex-col overflow-hidden rounded-2xl transition duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-glow">
      <button
        type="button"
        onClick={() => openPost(post.id)}
        aria-label={`View ${post.title} details`}
        className="relative block aspect-[4/3] w-full overflow-hidden focus-visible:outline-offset-[-4px]"
      >
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 640px) 460px, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">
          <Icon className="size-3.5" aria-hidden="true" /> {post.category}
        </span>
      </button>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="text-lg font-bold">
          <button type="button" onClick={() => openPost(post.id)} className="flex items-center gap-1 text-left hover:text-accent">
            {post.title}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </h3>
        <p className="text-sm text-muted">{post.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5">
          {post.tech.slice(0, 4).map((tech) => (
            <li key={tech} className={chip}>
              {tech}
            </li>
          ))}
          {post.tech.length > 4 && <li className={chip}>+{post.tech.length - 4}</li>}
        </ul>
        <ProjectLinks post={post} />
      </div>
    </article>
  );
}

function ProjectSection({ title, items }: { title: string; items: Post[] }) {
  return (
    <section>
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{title}</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((post, index) => (
          <li key={post.id}>
            <Reveal delay={(index % 2) * 0.1} className="h-full">
              <ProjectCard post={post} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectsTab() {
  return (
    <div className="space-y-10 px-4 sm:px-0">
      <ProjectSection title="Featured projects" items={projects.filter((p) => p.featured)} />
      <ProjectSection title="More builds" items={projects.filter((p) => !p.featured)} />
    </div>
  );
}
