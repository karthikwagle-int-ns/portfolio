"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { profile } from "@/data/profile";
import { stories } from "@/data/stories";
import { Modal } from "@/components/ui/Modal";
import { storyIcons } from "./icons";

const DURATION = 6;
const HOLD_MS = 250;

type Props = { index: number | null; onChange: (index: number | null) => void };

function Story({ index, onChange }: { index: number; onChange: Props["onChange"] }) {
  const story = stories[index];
  const Icon = storyIcons[story.id];
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);
  const controls = useRef<AnimationPlaybackControls>(null);
  const pressedAt = useRef(0);

  const next = () => onChange(index + 1 < stories.length ? index + 1 : null);
  const previous = () => onChange(Math.max(index - 1, 0));
  const advance = useRef(next);

  useEffect(() => {
    advance.current = next;
  });

  useEffect(() => {
    progress.set(0);
    if (reduced) return;
    controls.current = animate(progress, 1, {
      duration: DURATION,
      ease: "linear",
      onComplete: () => advance.current(),
    });
    return () => controls.current?.stop();
  }, [index, progress, reduced]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") advance.current();
      if (event.key === "ArrowLeft") onChange(Math.max(index - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onChange]);

  const press = () => {
    pressedAt.current = Date.now();
    controls.current?.pause();
  };

  // A quick tap navigates; a long press only pauses.
  const release = (event: PointerEvent<HTMLDivElement>) => {
    controls.current?.play();
    if (Date.now() - pressedAt.current > HOLD_MS) return;
    const box = event.currentTarget.getBoundingClientRect();
    if (event.clientX - box.left < box.width / 3) previous();
    else next();
  };

  return (
    <div className={`relative flex h-full flex-col overflow-hidden bg-gradient-to-b sm:rounded-2xl ${story.tone}`}>
      <div className="flex gap-1 p-3 pb-2" aria-hidden="true">
        {stories.map((item, i) => (
          <span key={item.id} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/25">
            {i === index && !reduced ? (
              <motion.span className="block h-full origin-left bg-white" style={{ scaleX: progress }} />
            ) : (
              <span className={`block h-full bg-white ${i <= index ? "w-full" : "w-0"}`} />
            )}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2 px-3">
        <span className="relative size-8 overflow-hidden rounded-full border border-white/40">
          <Image src={profile.avatar} alt="" fill sizes="32px" className="object-cover" />
        </span>
        <span className="text-sm font-semibold">{profile.username}</span>
        <span className="flex-1 text-sm text-white/60">{story.label}</span>
        <button type="button" onClick={() => onChange(null)} aria-label="Close story" className="rounded-full p-1.5 hover:bg-white/10">
          <X className="size-5" />
        </button>
      </div>

      {/* Scrolls when a short screen can't fit the card, so the controls stay on screen. */}
      <div
        key={story.id}
        className="no-scrollbar flex min-h-0 flex-1 touch-pan-y select-none flex-col overflow-y-auto px-7 py-3"
        onPointerDown={press}
        onPointerUp={release}
        onPointerCancel={() => controls.current?.play()}
      >
        <motion.div
          className="my-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          aria-live="polite"
        >
          <span className="glass mb-6 flex size-16 items-center justify-center rounded-2xl [@media(max-height:700px)]:hidden">
            <Icon className="size-8" aria-hidden="true" />
          </span>
          <h2 className="text-3xl font-extrabold leading-tight [@media(max-height:700px)]:text-2xl">{story.title}</h2>
          <p className="mt-3 text-zinc-200 [@media(max-height:700px)]:mt-1 [@media(max-height:700px)]:text-sm">{story.body}</p>
          <ul className="mt-6 space-y-2.5 [@media(max-height:700px)]:mt-3 [@media(max-height:700px)]:space-y-1.5">
            {story.points.map((point, i) => (
              <motion.li
                key={point}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.12 }}
                className="rounded-xl bg-black/35 px-4 py-3 text-sm [@media(max-height:700px)]:py-1.5 [@media(max-height:700px)]:text-xs"
              >
                {point}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="flex justify-between p-4">
        <button type="button" onClick={previous} disabled={index === 0} aria-label="Previous story" className="glass rounded-full p-2 disabled:opacity-30">
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" onClick={next} aria-label="Next story" className="glass rounded-full p-2">
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}

export function StoryViewer({ index, onChange }: Props) {
  return (
    <Modal
      open={index !== null}
      onClose={() => onChange(null)}
      label="Story"
      className="h-dvh w-full bg-ink sm:h-[min(90dvh,760px)] sm:w-[420px] sm:rounded-2xl"
    >
      {index !== null && <Story index={index} onChange={onChange} />}
    </Modal>
  );
}
