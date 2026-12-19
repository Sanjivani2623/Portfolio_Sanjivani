"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { experience } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function Entry({ item, index }: { item: (typeof experience)[number]; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const hasDetails = item.bullets.length > 0;

  return (
    <Reveal delay={0.05 * index} className="relative pl-10">
      <span className="absolute left-0 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-bg ring-2 ring-accent">
        <span className="h-2 w-2 rounded-full bg-accent" />
      </span>

      <p className="text-xs font-semibold tracking-wide text-accent">{item.period}</p>
      <h3 className="mt-1 text-xl font-semibold">{item.org}</h3>
      <p className="text-sm text-muted">{item.role}</p>

      {hasDetails && (
        <>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-fg/80 transition hover:text-accent"
          >
            {open ? "Hide details" : "View details"}
            <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
          </button>

          <div
            className={`grid transition-all duration-300 ease-out ${
              open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <ul className="space-y-2 text-sm leading-relaxed text-muted">
                {item.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {b}
                  </li>
                ))}
              </ul>
              {item.stack.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((s) => (
                    <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </Reveal>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="experience" className="relative overflow-hidden border-t border-line py-24">
      <div className="orb -bottom-48 -left-40 h-96 w-96 opacity-60" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[0.8fr_1.2fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionHeading eyebrow="My journey" title={<>Experience<br />Roadmap.</>}>
            A timeline of my journey, from university to industry, building skills and solving
            real-world problems.
          </SectionHeading>
        </div>

        <div ref={ref} className="relative space-y-12">
          <div className="absolute bottom-0 left-[9px] top-2 w-px bg-line" />
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute bottom-0 left-[9px] top-2 w-px bg-accent"
          />
          {experience.map((item, i) => (
            <Entry key={item.org} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
