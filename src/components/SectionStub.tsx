// Temporary placeholder so nav anchors work until each section is built (phases 2-4).
export default function SectionStub({
  id,
  eyebrow,
  title,
}: {
  id: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <section id={id} className="relative border-t border-line py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-4xl font-medium tracking-tight">{title}</h2>
        <p className="mt-4 text-sm text-muted">Coming in the next phase.</p>
      </div>
    </section>
  );
}
