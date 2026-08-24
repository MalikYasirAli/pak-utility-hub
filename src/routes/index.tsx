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
        property: "og:url",
        content: canonical("/"),
      },
    ],
    links: [{ rel: "canonical", href: canonical("/") }],
  }),
  component: Index,
});

function Index() {
  const t = (key: string) => key;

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
      {/* Hero */}
      <section className="mb-6 overflow-hidden rounded-3xl bg-gradient-primary p-6 text-primary-foreground shadow-[var(--shadow-card)]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-80">
          100% free · no signup
        </p>

        <h1 className="mt-2 text-2xl font-black leading-tight sm:text-3xl">
          {t("appName")}
        </h1>

        <p className="mt-2 max-w-md text-sm opacity-90">
          {t("tagline")}
        </p>
      </section>

      {/* Main tools */}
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

      {/* About the website */}
      <section className="mt-10 space-y-6 text-sm leading-relaxed">
        <div>
          <h2 className="text-lg font-bold">
            What is Pak Utility Hub?
          </h2>

          <p className="mt-2 text-muted-foreground">
            Pak Utility Hub is a free collection of practical document and
            image tools designed for common everyday file tasks. Instead of
            installing a separate application for every small job, users can
            open the required tool in their browser and complete the task in
            one place.
          </p>

          <p className="mt-2 text-muted-foreground">
            The website is designed for everyday paperwork such as scanned
            documents, application forms, photographs, CVs and QR codes. The
            interface is designed to work across phones, tablets and desktop
            computers and is available in English and Urdu.
          </p>
        </div>

        {/* How the tools help */}
        <div>
          <h2 className="text-lg font-bold">
            What can you do with Pak Utility Hub?
          </h2>

          <div className="mt-3 space-y-4 text-muted-foreground">
            <div>
              <h3 className="font-semibold text-foreground">
                Convert images into PDF files
              </h3>

              <p className="mt-1">
                The Image to PDF tool can combine supported photos or scanned
                images into an ordered PDF. This can be useful when several
                pages need to be submitted as one document.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground">
                Work with PDF documents
              </h3>

              <p className="mt-1">
                PDF Tools provides common PDF operations such as merging
                documents, splitting pages, reducing file size and converting
                PDF pages into images.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground">
                Resize photographs
              </h3>

              <p className="mt-1">
                Photo Resize can be used when a website, application or form
                requires a particular image size. Users can select dimensions
                or available presets and adjust image quality where supported.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground">
                Create a professional CV
              </h3>

              <p className="mt-1">
                CV Maker provides sections for entering personal, education,
                experience and other CV information. Users can select a
                template, review the result and create a PDF version of their
                CV.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground">
                Scan QR codes
              </h3>

              <p className="mt-1">
                QR Scanner can read supported QR codes using the device camera
                or an uploaded QR image. Depending on the result, users can
                copy the detected information or open a link.
              </p>
            </div>
          </div>
        </div>

        {/* Five tools */}
        <div>
          <h2 className="text-lg font-bold">
            Explore the five main tools
          </h2>

          <ul className="mt-3 space-y-3 text-muted-foreground">
            <li>
              <Link
                className="font-semibold text-foreground hover:text-primary"
                to="/image-to-pdf"
              >
                Image to PDF
              </Link>{" "}
              — combine supported JPG, PNG or WebP images into an ordered PDF
              and use available compression options.
            </li>

            <li>
              <Link
                className="font-semibold text-foreground hover:text-primary"
                to="/pdf-tools"
              >
                PDF Tools
              </Link>{" "}
              — merge PDF files, split selected page ranges, reduce file size
              or export PDF pages as images.
            </li>

            <li>
              <Link
                className="font-semibold text-foreground hover:text-primary"
                to="/photo-resize"
              >
                Photo Resize
              </Link>{" "}
              — resize photographs to custom dimensions or available presets
              and adjust image quality.
            </li>

            <li>
              <Link
                className="font-semibold text-foreground hover:text-primary"
                to="/cv-maker"
              >
                CV Maker
              </Link>{" "}
              — enter CV information, choose a template, preview the document
              and create a PDF CV.
            </li>

            <li>
              <Link
                className="font-semibold text-foreground hover:text-primary"
                to="/qr-scanner"
              >
                QR Scanner
              </Link>{" "}
              — scan a QR code with a supported camera or upload a QR image
              and work with the detected result.
            </li>
          </ul>
        </div>

        {/* How to use */}
        <div>
          <h2 className="text-lg font-bold">
            How to use Pak Utility Hub
          </h2>

          <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
            <li>
              Choose the tool that matches the task you want to complete.
            </li>

            <li>
              Add the required image, PDF or information when the tool asks
              for it.
            </li>

            <li>
              Review the available options and make the changes you need.
            </li>

            <li>
              Create or process the result using the tool.
            </li>

            <li>
              Download the finished file or save it to My Files when the
              feature is available.
            </li>
          </ol>
        </div>

        {/* Privacy */}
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

        {/* FAQ */}
        <div>
          <h2 className="text-lg font-bold">
            Frequently asked questions
          </h2>

          <div className="mt-3 space-y-4">
            <div>
              <h3 className="font-semibold">
                Do I need to create an account?
              </h3>

              <p className="mt-1 text-muted-foreground">
                No account is required to use the main tools in Version 1 of
                Pak Utility Hub.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">
                Can I use the tools on my phone?
              </h3>

              <p className="mt-1 text-muted-foreground">
                Yes. The website is designed to work on phones, tablets and
                desktop computers through a modern web browser.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">
                Do I need to install software?
              </h3>

              <p className="mt-1 text-muted-foreground">
                No separate software installation is required to open the
                website and use its browser-based tools.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">
                Where are files saved?
              </h3>

              <p className="mt-1 text-muted-foreground">
                Files saved through My Files are kept in the browser storage
                on your device. They can be removed through the available
                file controls or by clearing the site's browser data.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">
                Is Pak Utility Hub free?
              </h3>

              <p className="mt-1 text-muted-foreground">
                The current Version 1 tools are available without a paid
                subscription or account.
              </p>
            </div>
          </div>
        </div>

        {/* Helpful links */}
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
