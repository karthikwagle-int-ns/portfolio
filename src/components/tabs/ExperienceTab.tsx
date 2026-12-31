"use client";

import { Award, Briefcase, GraduationCap, Trophy, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { achievements, certifications, education, experience } from "@/data/career";
import { Reveal } from "@/components/ui/Reveal";

function Section({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
        <Icon className="size-4 text-accent" aria-hidden="true" /> {title}
      </h2>
      {children}
    </section>
  );
}

const card = "glass rounded-2xl p-5 transition duration-300 hover:border-accent/40";

export function ExperienceTab() {
  return (
    <div className="space-y-10 px-4 sm:px-0">
      <Section icon={Briefcase} title="Experience">
        <ol className="relative space-y-4 border-l border-white/10 pl-6">
          {experience.map((job, index) => (
            <li key={job.company} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-6 size-3 rounded-full ring-4 ring-ink ${
                  job.current ? "story-gradient" : "bg-zinc-600"
                }`}
              />
              <Reveal delay={index * 0.1}>
                <article className={card}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold">{job.role}</h3>
                    {job.current && (
                      <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-accent">
                    {job.company}
                    {job.location && `, ${job.location}`}
                    {job.period && <span className="text-muted"> · {job.period}</span>}
                  </p>
                  {job.project && <p className="mt-2 text-sm font-semibold">Project: {job.project}</p>}
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-zinc-300 marker:text-accent/60">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section icon={GraduationCap} title="Education">
        <Reveal>
          <article className={card}>
            <h3 className="text-lg font-bold">{education.degree}</h3>
            <p className="text-sm font-medium text-accent">{education.institute}</p>
            <p className="mt-1 text-sm text-muted">
              {education.place} · {education.period} · CGPA {education.cgpa}
            </p>
          </article>
        </Reveal>
      </Section>

      <Section icon={Trophy} title="Achievements">
        <ul className="space-y-4">
          {achievements.map((item) => (
            <li key={item.event}>
              <Reveal>
                <article className={card}>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-sm font-medium text-accent">{item.event}</p>
                  <p className="mt-1 text-sm text-muted">{item.date}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section icon={Award} title="Certifications">
        <ul className="grid gap-4 sm:grid-cols-3">
          {certifications.map((cert, index) => (
            <li key={cert.name}>
              <Reveal delay={index * 0.1} className="h-full">
                <article className={`${card} h-full`}>
                  <h3 className="font-bold">{cert.name}</h3>
                  <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
