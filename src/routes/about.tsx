import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { canonical } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Pak Utility Hub — Free Online Tools" },
      {
        name: "description",
        content:
          "Learn about Pak Utility Hub, a free browser-based toolkit for PDF, photo, CV and QR code tasks. No account is required for the main tools.",
      },
      {
        property: "og:title",
        content: "About Pak Utility Hub — Free Online Tools",
      },
      {
        property: "og:description",
        content:
          "Learn about Pak Utility Hub and its free browser-based PDF, photo, CV and QR tools.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: canonical("/about"),
      },
    ],
    links: [{ rel: "canonical", href: canonical("/about") }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <AppShell title="About Pak Utility Hub">
      <article className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Useful file tasks in one place</h2>
          <p className="text-base leading-7 text-muted-foreground">
            Pak Utility Hub brings together five browser-based tools for common document, photo and
            QR-code tasks. You can use the tools without creating an account or installing a
            separate desktop app. The website is designed to work on phones, tablets and computers,
            with English and Urdu interface options.
          </p>
          <p className="text-base leading-7 text-muted-foreground">
            The tools are intended for everyday preparation and conversion. Review the result before
            you submit or rely on it, especially when a form has exact file, image or document
            requirements.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Explore the tools</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">
                <Link
                  to="/image-to-pdf"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  Image to PDF
                </Link>
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Arrange photos or scans into a multi-page A4 PDF, choose a filename, and optionally
                reduce image size. Results depend on the image formats your browser can open.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">
                <Link to="/pdf-tools" className="text-primary underline-offset-4 hover:underline">
                  PDF Tools
                </Link>
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Merge PDF files, extract selected pages, render pages as JPEGs, or reduce a PDF by
                re-rendering its pages. Compression turns page content into images, so text may no
                longer be selectable and quality can change.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">
                <Link
                  to="/photo-resize"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  Photo Resize
                </Link>
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Set custom pixel dimensions or choose a preset, adjust JPEG quality, and download a
                new copy. Presets use exact dimensions without cropping and may stretch images with
                a different aspect ratio.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">
                <Link to="/cv-maker" className="text-primary underline-offset-4 hover:underline">
                  CV Maker
                </Link>
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Enter personal details, education, experience and other sections, preview a
                template, then export a PDF. The draft is saved in this browser's local storage;
                clear it from the CV Maker when you want to remove it.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">
                <Link to="/qr-scanner" className="text-primary underline-offset-4 hover:underline">
                  QR Scanner
                </Link>
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Decode a QR code from an image or, with your permission, use the camera on a secure
                connection. Check decoded web addresses before opening them.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">How files and information are handled</h2>
          <p className="text-base leading-7 text-muted-foreground">
            File conversion and QR decoding run in your browser. Files saved through My Files are
            stored in browser IndexedDB, and your CV draft and preferences use local storage on the
            same device and browser profile. Google Analytics and Google AdSense scripts are also
            included on the site, so local file processing does not mean the website has no
            third-party services.
          </p>
          <p className="text-base leading-7 text-muted-foreground">
            Read the{" "}
            <Link
              to="/privacy"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            for details about storage, camera permission, analytics, advertising and hosting. The{" "}
            <Link
              to="/terms"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Terms of Use
            </Link>{" "}
            explain important limits of the tools.
          </p>
        </section>

        <section className="space-y-4 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-xl font-semibold">Questions or feedback?</h2>
          <p className="text-sm leading-6 text-muted-foreground">
            The contact page lets you compose a message in your own email application or copy it to
            your clipboard. It does not submit a server-side form.
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link
              to="/contact"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Contact Pak Utility Hub
            </Link>
          </div>
        </section>
      </article>
    </AppShell>
  );
}
