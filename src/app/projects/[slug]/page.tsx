import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import PipelineDiagram from "@/components/PipelineDiagram";
import { GithubIcon } from "@/components/icons";
import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.title} | Sanjivani Shendre`, description: project.tagline };
}

function Block({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <Reveal className="border-t border-line py-10">
      <p className="eyebrow">{eyebrow}</p>
      <div className="mt-4">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const index = projects.findIndex((p) => p.slug === slug);
  const study = caseStudies[slug];
  if (index === -1 || !study) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden pt-28">
        <div className="orb -right-32 top-10 h-96 w-96 opacity-60" />
        <article className="relative mx-auto max-w-4xl px-6 pb-20">
          <Link href="/#projects" className="btn-ghost !px-4 !py-1.5 !text-xs">
            <ArrowLeft size={14} /> Back to Projects
          </Link>

          <header className="mt-8">
            {project.context && <p className="eyebrow">{project.context}</p>}
            <h1 className="mt-3 text-4xl font-medium leading-tight tracking-tight sm:text-6xl">{project.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">{project.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="rounded-full border border-line bg-surface px-3 py-1 text-xs">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              {project.repo ? (
                <a href={project.repo} target="_blank" rel="noreferrer" className="btn-primary">
                  View on GitHub <GithubIcon className="h-4 w-4" />
                </a>
              ) : (
                <span className="btn-ghost cursor-default !border-dashed">
                  <Lock size={14} /> Code is private
                </span>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn-ghost">
                  Live demo <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </header>

          {study.metrics.length > 0 && (
            <Reveal className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {study.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl border border-line bg-surface p-4">
                  <p className="text-2xl font-semibold text-accent">{m.value}</p>
                  <p className="mt-1 text-xs leading-snug text-muted">{m.label}</p>
                </div>
              ))}
            </Reveal>
          )}

          <div className="mt-12">
            <Block eyebrow="The problem">
              <p className="leading-relaxed text-fg/90">{study.problem}</p>
            </Block>
            <Block eyebrow="The approach">
              <p className="leading-relaxed text-fg/90">{study.approach}</p>
              {study.role && (
                <p className="mt-4 rounded-xl border-l-2 border-accent bg-accent-soft px-4 py-3 text-sm">
                  <span className="font-semibold">My part: </span>
                  {study.role}
                </p>
              )}
            </Block>
            <Block eyebrow="How it works">
              <PipelineDiagram steps={study.pipeline} />
            </Block>
            <Block eyebrow="Key features">
              <ul className="grid gap-3 sm:grid-cols-2">
                {study.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-fg/90">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </Block>
            <Block eyebrow="Limitations and next steps">
              <ul className="space-y-3">
                {study.limitations.map((l) => (
                  <li key={l} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                    {l}
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <Link
            href={`/projects/${next.slug}`}
            className="group mt-6 flex items-center justify-between rounded-2xl border border-line bg-surface p-5 transition hover:border-accent/50"
          >
            <span>
              <span className="block text-xs text-muted">Next project</span>
              <span className="font-semibold">{next.title}</span>
            </span>
            <ArrowRight className="text-accent transition group-hover:translate-x-1" />
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
