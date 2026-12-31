"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";
import { posts } from "@/data/posts";
import { profile } from "@/data/profile";
import { usePortfolio } from "@/components/portfolio-context";
import { Modal } from "@/components/ui/Modal";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { button, chip } from "@/components/ui/styles";
import { Gallery } from "./Gallery";

const sideArrow =
  "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink transition hover:scale-110 xl:flex";

type Props = {
  postId: string | null;
  onChange: (id: string) => void;
  onClose: () => void;
};

export function PostModal({ postId, onChange, onClose }: Props) {
  const { selectTab } = usePortfolio();
  const index = posts.findIndex((p) => p.id === postId);
  const post = posts[index];
  const step = (by: number) => onChange(posts[(index + by + posts.length) % posts.length].id);

  useEffect(() => {
    if (index < 0) return;
    const onKey = (event: KeyboardEvent) => {
      const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (by) onChange(posts[(index + by + posts.length) % posts.length].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onChange]);

  return (
    <Modal
      open={Boolean(post)}
      onClose={onClose}
      label={post?.title ?? "Post"}
      className="w-full max-w-[60rem]"
    >
      {post && (
        <>
          <button type="button" onClick={() => step(-1)} aria-label="Previous post" className={`${sideArrow} -left-14`}>
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next post" className={`${sideArrow} -right-14`}>
            <ChevronRight className="size-5" />
          </button>

          <div className="flex max-h-[92dvh] flex-col overflow-y-auto rounded-t-3xl border border-white/10 bg-surface shadow-2xl sm:rounded-2xl md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:overflow-hidden">
            {/* The capped width keeps the square gallery inside the viewport height. */}
            <div className="order-2 w-full shrink-0 bg-black md:order-1 md:flex md:items-center">
              <div className="mx-auto w-full md:max-w-[86dvh]">
                <Gallery key={post.id} images={post.images} />
              </div>
            </div>

            <div className="contents md:order-2 md:flex md:max-h-[86dvh] md:min-h-0 md:flex-col md:border-l md:border-white/10">
              <div className="sticky top-0 z-20 order-1 flex items-center gap-3 border-b border-white/10 bg-surface p-3">
                <span className="relative size-9 shrink-0 overflow-hidden rounded-full">
                  <Image src={profile.avatar} alt="" fill sizes="36px" className="object-cover" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{profile.username}</p>
                  <p className="truncate text-xs text-muted">{post.category}</p>
                </div>
                <button type="button" onClick={() => step(-1)} aria-label="Previous post" className="rounded-full p-1.5 hover:bg-white/10 xl:hidden">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next post" className="rounded-full p-1.5 hover:bg-white/10 xl:hidden">
                  <ChevronRight className="size-5" />
                </button>
                <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 hover:bg-white/10">
                  <X className="size-5" />
                </button>
              </div>

              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="order-3 space-y-5 p-5 md:min-h-0 md:flex-1 md:overflow-y-auto"
              >
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">{post.title}</h2>
                  <p className="mt-1 text-sm text-accent">{post.summary}</p>
                </div>

                <div className="space-y-3 text-sm leading-relaxed text-zinc-300">
                  {post.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {post.highlights && (
                  <ul className="space-y-1.5 text-sm text-zinc-200">
                    {post.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {post.kind === "project" ? (
                  <>
                    <div>
                      <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">
                        Technologies
                      </h3>
                      {post.tech.length ? (
                        <ul className="flex flex-wrap gap-1.5">
                          {post.tech.map((tech) => (
                            <li key={tech} className={chip}>
                              {tech}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-muted">Tech stack details coming soon.</p>
                      )}
                    </div>
                    <ProjectLinks post={post} />
                  </>
                ) : (
                  <button
                    type="button"
                    className={button.secondary}
                    onClick={() => {
                      onClose();
                      selectTab("experience");
                    }}
                  >
                    View experience tab <ArrowRight className="size-4" />
                  </button>
                )}
              </motion.div>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
