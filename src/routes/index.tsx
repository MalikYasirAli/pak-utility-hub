import { canonical } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileImage,
  FileStack,
  ImageDown,
  IdCard,
  QrCode,
  ChevronRight,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useSettings } from "@/lib/settings";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Pak Utility Hub — Free PDF, Photo, CV & QR Tools",
      },
      {
        name: "description",
        content:
          "Pak Utility Hub provides free browser-based tools for converting images to PDF, managing PDFs, resizing photos, creating CVs and scanning QR codes.",
      },
      {
        property: "og:title",
        content: "Pak Utility Hub — Free PDF, Photo, CV & QR Tools",
      },
      {
        property: "og:description",
        content:
          "Free browser-based tools for PDF, photo, CV and QR code tasks. No account is required.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: canonical("/"),
      },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
  }),
  component: Index,
});

function Index() {
  const { t } = useSettings();

  const tools = [
    {
      to: "/image-to-pdf",
      icon: FileImage,
      title: t("imageToPdf"),
      desc: t("imageToPdfDesc"),
    },
    {
      to: "/pdf-tools",
      icon: FileStack,
      title: t("pdfTools"),
      desc: t("pdfToolsDesc"),
    },
    {
      to: "/photo-resize",
      icon: ImageDown,
      title: t("photoResize"),
      desc: t("photoResizeDesc"),
    },
    {
      to: "/cv-maker",
      icon: IdCard,
      title: t("cvMaker"),
      desc: t("cvMakerDesc"),
    },
    {
      to: "/qr-scanner",
      icon: QrCode,
      title: t("qrScanner"),
      desc: t("qrScannerDesc"),
    },
  ] as const;

  return (
    <AppShell>
      <section className="mb-6 overflow-hidden rounded-3xl bg-gradient-primary p-6 text-primary-foreground shadow-[var(--shadow-card)]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-80">
          100% free · no signup
        </p>

        <h2 className="mt-2 text-2xl font-black leading-tight sm:text-3xl">
          {t("appName")}
        </h2>

        <p className="mt-2 max-w-md text-sm opacity-90">
          {t("tagline")}
        </p>
      </section>

      <section aria-labelledby="tools-heading">
        <h2 id="tools-heading" className="mb-3 text-lg font-bold">
          Free document and image tools
        </h2>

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
                <span className="block truncate text-base font-bold">
                  {tool.title}
                </span>

                <span className="block text-sm text-muted-foreground">
                  {tool.desc}
                </span>
              </span>

              <ChevronRight className="size-5 shrink-0 text-muted-foreground rtl:rotate-180" />
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 space-y-6 text-sm leading-relaxed">
        <div>
          <h2 className="text-lg font-bold">
            What is Pak Utility Hub?
          </h2>

          <p className="mt-2 text-muted-foreground">
            Pak Utility Hub brings five free browser-based tools for everyday
            document and photo tasks into one place. Use it to convert images
            to PDF, manage PDF pages, resize photos, create a CV or scan QR
            codes. It works across phones, tablets and computers in English
            and Urdu.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4">
          <h2 className="text-base font-bold">
            Your files and privacy
          </h2>

          <p className="mt-2 text-muted-foreground">
            Supported file processing is designed to happen locally in your
            browser. Selected files are not uploaded to Pak Utility Hub
            servers for processing. Files saved through the My Files feature
            are stored in your browser's own storage on your device.
          </p>

          <p className="mt-2 text-muted-foreground">
            For more information about file processing, browser storage,
            camera access and third-party services, read our{" "}
            <Link
              className="font-medium text-foreground hover:text-primary"
              to="/privacy"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold">
            Learn more
          </h2>

          <p className="mt-2 text-muted-foreground">
            You can learn more about the website on the{" "}
            <Link
              className="font-medium text-foreground hover:text-primary"
              to="/about"
            >
              About page
            </Link>
            , review the{" "}
            <Link
              className="font-medium text-foreground hover:text-primary"
              to="/terms"
            >
              Terms of Use
            </Link>
            , or contact us through the{" "}
            <Link
              className="font-medium text-foreground hover:text-primary"
              to="/contact"
            >
              Contact page
            </Link>
            .
          </p>
        </div>
      </section>
    </AppShell>
  );
}
