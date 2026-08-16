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

      <section className="mt-10 space-y-6 text-sm leading-relaxed">
        <div>
          <h2 className="text-lg font-bold">What is Pak Utility Hub?</h2>
          <p className="mt-2 text-muted-foreground">
            Pak Utility Hub is a free collection of everyday document and image tools that run
            entirely in your web browser. There is nothing to install and no account to create:
            open a tool, add your file, and download the result. The tools were built for the
            paperwork people deal with most — application forms, scanned documents, ID photos,
            CVs and QR codes — and they work the same on a phone, tablet or desktop. The interface
            is available in English and Urdu.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold">The five tools</h2>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li>
              <Link className="font-semibold text-foreground hover:text-primary" to="/image-to-pdf">
                Image to PDF
              </Link>{" "}
              — combine JPG, PNG or WebP pictures into one ordered PDF, with optional compression.
            </li>
            <li>
              <Link className="font-semibold text-foreground hover:text-primary" to="/pdf-tools">
                PDF Tools
              </Link>{" "}
              — merge PDFs, split a page range, compress a large file, or export pages as images.
            </li>
            <li>
              <Link className="font-semibold text-foreground hover:text-primary" to="/photo-resize">
                Photo Resize
              </Link>{" "}
              — set exact pixel dimensions or a preset such as passport size, and control quality.
            </li>
            <li>
              <Link className="font-semibold text-foreground hover:text-primary" to="/cv-maker">
                CV Maker
              </Link>{" "}
              — fill in each CV section, choose a template, and download a print-ready PDF.
            </li>
            <li>
              <Link className="font-semibold text-foreground hover:text-primary" to="/qr-scanner">
                QR Scanner
              </Link>{" "}
              — read a QR code with your camera or from a saved image, then copy or open it.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4">
          <h2 className="text-base font-bold">Your files stay on your device</h2>
          <p className="mt-2 text-muted-foreground">
            Every conversion, resize and export happens locally using open-source libraries loaded
            into the page. Files are not uploaded to a server, and anything you generate is kept in
            your browser's own storage under{" "}
            <Link className="font-medium text-foreground hover:text-primary" to="/files">
              My Files
            </Link>{" "}
            until you delete it. Read more in our{" "}
            <Link className="font-medium text-foreground hover:text-primary" to="/privacy">
              Privacy Policy
            </Link>
            ,{" "}
            <Link className="font-medium text-foreground hover:text-primary" to="/terms">
              Terms of Use
            </Link>{" "}
            or{" "}
            <Link className="font-medium text-foreground hover:text-primary" to="/about">
              About
            </Link>{" "}
            page — questions are welcome on the{" "}
            <Link className="font-medium text-foreground hover:text-primary" to="/contact">
              Contact
            </Link>{" "}
            page.
          </p>
        </div>
      </section>
    </AppShell>
  );
}

