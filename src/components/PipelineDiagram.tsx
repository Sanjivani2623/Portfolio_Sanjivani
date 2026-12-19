import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

/** Numbered step diagram; scrolls sideways on small screens */
export default function PipelineDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="overflow-x-auto pb-2">
      <ol className="flex min-w-max items-stretch gap-2">
        {steps.map((s, i) => (
          <Reveal key={s} delay={0.07 * i}>
            <li className="flex items-center gap-2">
              <div className="flex h-full w-40 flex-col rounded-xl border border-line bg-surface p-4">
                <span className="text-xs font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-2 text-sm font-medium leading-snug">{s}</span>
              </div>
              {i < steps.length - 1 && <ArrowRight size={16} className="shrink-0 text-accent" />}
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
