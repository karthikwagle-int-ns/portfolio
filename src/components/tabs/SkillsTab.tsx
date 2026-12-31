"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layout, Lightbulb, Server, Wrench, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { concepts, skillGroups, type SkillGroup } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { chip } from "@/components/ui/styles";

const icons: Record<SkillGroup["id"], LucideIcon> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
};

const columns = (index: number, count: number) => {
  if (index === 0) return "grid-cols-2 min-[480px]:grid-cols-5";
  if (count === 4) return "grid-cols-2 min-[480px]:grid-cols-4 sm:grid-cols-2 lg:grid-cols-4";
  return "grid-cols-2 min-[480px]:grid-cols-3";
};

export function SkillsTab() {
  return (
    <div className="grid gap-4 px-4 sm:grid-cols-2 sm:px-0">
      {skillGroups.map((group, index) => {
        const Icon = icons[group.id];
        return (
          <Reveal
            key={group.id}
            delay={(index % 2) * 0.1}
            className={index === 0 ? "sm:col-span-2" : ""}
          >
            <section className="glass h-full rounded-2xl p-5">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-bold">
                <Icon className="size-4 text-accent" aria-hidden="true" /> {group.title}
              </h2>
              <ul className={`grid gap-2.5 ${columns(index, group.skills.length)}`}>
                {group.skills.map((skill, i) => (
                  <motion.li
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ y: -5 }}
                    className="flex flex-col items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-2 py-4 text-center transition-colors hover:border-white/25"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-11 items-center justify-center rounded-xl font-mono text-sm font-bold"
                      style={{ color: skill.color, background: `${skill.color}1a` }}
                    >
                      {skill.logo ? (
                        <Image
                          src={`/skills/${skill.logo}.svg`}
                          alt=""
                          width={28}
                          height={28}
                          className={`size-7 ${skill.white ? "brightness-0 invert" : ""}`}
                        />
                      ) : (
                        skill.mark
                      )}
                    </span>
                    <span className="text-xs font-medium">{skill.name}</span>
                  </motion.li>
                ))}
              </ul>
            </section>
          </Reveal>
        );
      })}
      <Reveal className="sm:col-span-2">
        <section className="glass rounded-2xl p-5">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-bold">
            <Lightbulb className="size-4 text-accent" aria-hidden="true" /> Concepts and practices
          </h2>
          <ul className="flex flex-wrap gap-2">
            {concepts.map((concept) => (
              <li key={concept} className={chip}>
                {concept}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
