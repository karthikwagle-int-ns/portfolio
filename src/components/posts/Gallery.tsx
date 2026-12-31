"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Screenshot } from "@/data/types";

const arrow =
  "absolute top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 backdrop-blur transition hover:bg-black/85";

export function Gallery({ images }: { images: Screenshot[] }) {
  const [[index, direction], setState] = useState([0, 0]);
  const image = images[index];
  const many = images.length > 1;

  const go = (step: number) =>
    setState([(index + step + images.length) % images.length, step]);

  return (
    <div className="relative aspect-square w-full overflow-hidden bg-black">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={image.src}
          custom={direction}
          className="absolute inset-0"
          variants={{
            enter: (d: number) => ({ x: `${d * 100}%` }),
            center: { x: 0 },
            exit: (d: number) => ({ x: `${d * -100}%` }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          drag={many ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.6}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(1);
            else if (info.offset.x > 60) go(-1);
          }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            draggable={false}
            sizes="(min-width: 768px) 560px, 100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {image.illustrative && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-black/65 px-2.5 py-1 text-[11px] text-zinc-200 backdrop-blur">
          Illustrative preview
        </span>
      )}

      {many && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${arrow} left-2`}>
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${arrow} right-2`}>
            <ChevronRight className="size-5" />
          </button>
          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
            {images.map((item, i) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setState([i, i > index ? 1 : -1])}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full shadow transition-all ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/45"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
