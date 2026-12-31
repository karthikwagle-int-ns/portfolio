import { ExternalLink } from "lucide-react";
import type { Post } from "@/data/types";
import { GitHubIcon } from "./BrandIcons";
import { button } from "./styles";

export function ProjectLinks({ post }: { post: Post }) {
  return (
    <div className="flex flex-wrap gap-2">
      {post.repo ? (
        <a href={post.repo} target="_blank" rel="noreferrer" className={button.secondary}>
          <GitHubIcon className="size-4" /> Repository
        </a>
      ) : (
        <span className={button.disabled}>
          <GitHubIcon className="size-4" /> Repo coming soon
        </span>
      )}
      {post.demo ? (
        <a href={post.demo} target="_blank" rel="noreferrer" className={button.primary}>
          <ExternalLink className="size-4" /> Live demo
        </a>
      ) : (
        <span className={button.disabled}>
          <ExternalLink className="size-4" /> Demo not published
        </span>
      )}
    </div>
  );
}
