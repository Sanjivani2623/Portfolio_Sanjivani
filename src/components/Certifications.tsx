import { Award, BookOpenText, Cloud, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { certifications } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const icons: ReactNode[] = [
  <Sparkles key="a" size={20} />,
  <Award key="b" size={20} />,
  <Cloud key="c" size={20} />,
  <BookOpenText key="d" size={20} />,
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative overflow-hidden border-t border-line py-24">
      <div className="orb -bottom-48 -right-32 h-80 w-80 opacity-50" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[0.8fr_1.2fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionHeading eyebrow="Achievements" title={<>Certifications &amp;<br />Achievements.</>}>
            Continuous learning, always.
          </SectionHeading>
        </div>

        <ul className="space-y-3">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={0.05 * i}>
              <li className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 transition hover:border-accent/50">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  {icons[i % icons.length]}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold leading-snug">{c.title}</p>
                  <p className="text-xs text-muted">
                    {c.issuer}
                    {c.date && ` · ${c.date}`}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <li className="rounded-2xl border border-line bg-surface px-5 py-4 text-sm text-muted">
              <span className="font-semibold text-fg">Leadership:</span> Treasurer, ACM-W ASEB (2023-24),
              leading 20+ members and organizing technical workshops, talks and hackathons.
            </li>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
