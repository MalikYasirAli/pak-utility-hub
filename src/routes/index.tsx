import { canonical } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileImage, FileStack, ImageDown, IdCard, QrCode, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useSettings } from "@/lib/settings";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pak Utility Tools — PDF, Photo, CV & QR Toolkit" },
      {
        name: "description",
        content:
          "Convert images to PDF, merge & split PDFs, resize photos, build a CV and scan QR codes — free, no signup, works in your browser.",
      },
      { property: "og:title", content: "Pak Utility Tools — PDF, Photo, CV & QR Toolkit" },
      {
        property: "og:description",
        content: "Convert images to PDF, merge & split PDFs, resize photos, build a CV and scan QR codes — free, no signup, works in your browser.",
      },
      { property: "og:url", content: canonical("/") },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
  }),
  component: Index,
});

function Index() {
  const { t } = useSettings();

  const tools = [
    { to: "/image-to-pdf", icon: FileImage, title: t("imageToPdf"), desc: t("imageToPdfDesc") },
    { to: "/pdf-tools", icon: FileStack, title: t("pdfTools"), desc: t("pdfToolsDesc") },
    { to: "/photo-resize", icon: ImageDown, title: t("photoResize"), desc: t("photoResizeDesc") },
    { to: "/cv-maker", icon: IdCard, title: t("cvMaker"), desc: t("cvMakerDesc") },
    { to: "/qr-scanner", icon: QrCode, title: t("qrScanner"), desc: t("qrScannerDesc") },
  ] as const;

  return (
    <AppShell>
      <section className="mb-6 overflow-hidden rounded-3xl bg-gradient-primary p-6 text-primary-foreground shadow-[var(--shadow-card)]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-80">
          100% free · no signup
        </p>
        <h2 className="mt-2 text-2xl font-black leading-tight sm:text-3xl">{t("appName")}</h2>
        <p className="mt-2 max-w-md text-sm opacity-90">{t("tagline")}</p>
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        {tools.map((tool) => (
          <Link
            key={tool.to}
            to={tool.to}
            className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:border-primary/40"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground transition-colors group-hover:bg-gradient-primary group-hover:text-primary-foreground">
              <tool.icon className="size-6" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base font-bold">{tool.title}</span>
              <span className="block truncate text-sm text-muted-foreground">{tool.desc}</span>
            </span>
            <ChevronRight className="size-5 shrink-0 text-muted-foreground rtl:rotate-180" />
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
