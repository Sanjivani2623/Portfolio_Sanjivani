"use client";

import { useState } from "react";
import { Boxes, Brain, ChevronDown, Code2, FlaskConical, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { skills } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const icons: Record<string, ReactNode> = {
  Languages: <Code2 size={22} />,
  "Frameworks & Databases": <Boxes size={22} />,
  "AI / LLM Tooling": <Brain size={22} />,
  Testing: <FlaskConical size={22} />,
  "Concepts & Tools": <Wrench size={22} />,
};

export default function Skills() {
  const [open, setOpen] = useState<string | null>(skills[0].group);

  return (
    <section id="skills" className="relative overflow-hidden border-t border-line py-24">
      <div className="orb -bottom-52 -left-32 h-80 w-80 opacity-50" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[0.8fr_1.2fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionHeading eyebrow="Technical skills" title={<>Skills<br />at a Glance.</>}>
            A quick look at the technologies I work with.
          </SectionHeading>
        </div>

        <div className="space-y-3">
          {skills.map((g, i) => {
            const isOpen = open === g.group;
            return (
              <Reveal key={g.group} delay={0.05 * i}>
                <div
                  className={`rounded-2xl border bg-surface transition-colors ${
                    isOpen ? "border-accent/50" : "border-line"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : g.group)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-accent">{icons[g.group]}</span>
                    <span className="flex-1">
                      <span className="block font-semibold">{g.group}</span>
                      {!isOpen && (
                        <span className="block text-xs text-muted">{g.items.length} skills</span>
                      )}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-wrap gap-2 px-5 pb-5">
                        {g.items.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-fg/90 transition hover:border-accent hover:text-accent"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
