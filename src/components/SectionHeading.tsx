import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Left-column heading block shared by the section layouts */
export default function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">{title}</h2>
      {children && <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">{children}</p>}
      <div className="mt-6 h-0.5 w-12 rounded bg-accent" />
    </Reveal>
  );
}
