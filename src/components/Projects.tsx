"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const filters = ["All", "AI/ML", "NLP", "Full-stack", "Research"] as const;

// Each card gets a slightly different orb position so the grid does not look repetitive
const orbPositions = [
  "-right-6 -top-10",
  "-left-8 -top-12",
  "right-10 -top-14",
  "-right-12 top-0",
  "left-10 -top-16",
  "-right-2 -top-12",
  "-left-4 -top-10",
];

export default function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter((p) => active === "All" || p.tags.includes(active));

  return (
    <section id="projects" className="relative overflow-hidden border-t border-line py-24">
      <div className="orb -left-40 top-1/3 h-80 w-80 opacity-50" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div className="md:sticky md:top-28 md:self-start">
            <SectionHeading eyebrow="My projects" title={<>Things I&rsquo;ve<br /><span className="text-accent">Built.</span></>}>
              A collection of projects that reflect my skills and curiosity.
            </SectionHeading>
          </div>

          <div>
            <Reveal>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActive(f)}
                    aria-pressed={active === f}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                      active === f
                        ? "border-accent bg-accent text-white"
                        : "border-line text-muted hover:border-accent hover:text-accent"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </Reveal>

            <motion.div layout className="mt-6 grid gap-5 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visible.map((p) => {
                  const i = projects.indexOf(p);
                  return (
                    <motion.div
                      key={p.slug}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Link
                        href={`/projects/${p.slug}`}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:border-accent/50"
                      >
                        <div className="relative h-28 overflow-hidden bg-surface-2">
                          <div className={`orb h-32 w-32 ${orbPositions[i % orbPositions.length]}`} />
                          <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                          {p.context && (
                            <span className="absolute left-3 top-3 rounded-full bg-bg/70 px-2.5 py-0.5 text-[10px] font-semibold text-fg backdrop-blur">
                              {p.context}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col p-5 pt-2">
                          <h3 className="font-semibold leading-snug">{p.title}</h3>
                          <p className="mt-1 text-xs leading-relaxed text-muted">{p.tagline}</p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {p.stack.slice(0, 4).map((s) => (
                              <span key={s} className="rounded-full border border-line px-2 py-0.5 text-[10px] text-muted">
                                {s}
                              </span>
                            ))}
                          </div>
                          <span className="mt-auto flex items-center gap-1 pt-5 text-xs font-semibold text-accent">
                            View case study
                            <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
