export type Faq = { q: string; a: string };

export function ToolContent({
  intro,
  steps,
  faqs,
}: {
  intro: string;
  steps: string[];
  faqs: Faq[];
}) {
  return (
    <section className="mt-8 space-y-6 text-sm leading-relaxed">
      <p className="text-muted-foreground">{intro}</p>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="text-base font-bold">How to use this tool</h2>
        <ol className="mt-3 space-y-2 text-muted-foreground">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                {i + 1}
              </span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="text-base font-bold">Frequently asked questions</h2>
        <dl className="mt-3 space-y-4">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-1 text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export const faqJsonLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
