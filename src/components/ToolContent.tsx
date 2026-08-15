import { Link } from "@tanstack/react-router";
import { toolContent, toolMeta, type Faq, type ToolKey } from "@/lib/tool-content";

export type { Faq };

const infoLinks = [
  { to: "/about", label: "About Pak Utility Hub" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Use" },
  { to: "/contact", label: "Contact us" },
] as const;

export function ToolContent({ tool }: { tool: ToolKey }) {
  const c = toolContent[tool];
  const related = (Object.keys(toolMeta) as ToolKey[]).filter((k) => k !== tool);

  return (
    <section className="mt-10 space-y-6 text-sm leading-relaxed">
      <div>
        <h2 className="text-lg font-bold">{c.heading}</h2>
        <p className="mt-2 text-muted-foreground">{c.intro}</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="text-base font-bold">How to use this tool</h2>
        <ol className="mt-3 space-y-2 text-muted-foreground">
          {c.steps.map((s, i) => (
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
        <h2 className="text-base font-bold">Main features</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {c.features.map((f) => (
            <div key={f.title}>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1 text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="text-base font-bold">Common use cases</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground rtl:pl-0 rtl:pr-5">
          {c.useCases.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="text-base font-bold">Privacy and local processing</h2>
        <p className="mt-2 text-muted-foreground">{c.privacy}</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4">
        <h2 className="text-base font-bold">Frequently asked questions</h2>
        <dl className="mt-3 space-y-4">
          {c.faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-1 text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="rounded-2xl bg-accent/60 p-4 font-medium text-accent-foreground">{c.cta}</p>

      <div>
        <h2 className="text-base font-bold">Other tools on Pak Utility Hub</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {related.map((k) => (
            <Link
              key={k}
              to={toolMeta[k].path}
              className="rounded-2xl border border-border bg-card p-3 transition-colors hover:border-primary/40"
            >
              <span className="block font-semibold">{toolMeta[k].name}</span>
              <span className="block text-muted-foreground">{toolMeta[k].blurb}</span>
            </Link>
          ))}
        </div>
        <nav className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {infoLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              {l.label}
            </Link>
          ))}
        </nav>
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
