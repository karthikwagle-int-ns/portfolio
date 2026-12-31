"use client";

import { motion } from "framer-motion";
import { posts } from "@/data/posts";
import { PostTile } from "@/components/posts/PostTile";

export function PostsTab() {
  return (
    <ul className="grid grid-cols-3 gap-0.5 sm:gap-1.5">
      {posts.map((post, index) => (
        <motion.li
          key={post.id}
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -20px 0px" }}
          transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <PostTile post={post} />
        </motion.li>
      ))}
    </ul>
  );
}
