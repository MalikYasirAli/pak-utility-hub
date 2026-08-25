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
          <h1 className="text-3xl font-bold tracking-tight">
            About Pak Utility Hub
          </h1>

          <p className="text-base leading-7 text-muted-foreground">
            Pak Utility Hub is a free collection of practical online tools for
            everyday document, photo and QR code tasks. The tools are designed
            to be simple to use on phones, tablets and computers without
            requiring an account or complicated software.
          </p>

          <p className="text-base leading-7 text-muted-foreground">
            Our goal is to make common tasks such as converting images to PDF,
            working with PDF files, resizing photos, creating a CV and scanning
            QR codes easier and more accessible.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">What you can do</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">Image to PDF</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Combine JPG, PNG and WebP images into an ordered PDF document.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold">PDF Tools</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Merge PDF files, extract selected pages, compress documents and
                convert PDF pages into images.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold">Photo Resize</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Resize photos to specific pixel dimensions and adjust image
                quality when you need to meet an upload size or dimension
                requirement.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold">CV Maker</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Create a professional CV by entering your personal details,
                education, experience, skills and other information, then
                export it as a PDF.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold">QR Scanner</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Scan QR codes using your device camera or upload an existing
                QR-code image and view the decoded information.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Designed for simple everyday use
          </h2>

          <p className="text-base leading-7 text-muted-foreground">
            Pak Utility Hub is intended for students, job seekers, applicants,
            office workers, small businesses and anyone who needs to prepare
            documents or images quickly. The interface is designed to work
            across mobile and desktop devices.
          </p>

          <p className="text-base leading-7 text-muted-foreground">
            You can use the tools for tasks such as preparing application
            documents, combining scanned pages, resizing an ID photo, creating
            a CV or reading information stored in a QR code.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">
            Privacy and local processing
          </h2>

          <p className="text-base leading-7 text-muted-foreground">
            Where a tool supports local processing, files are processed inside
            your browser on your device rather than being uploaded to a remote
            processing server. Some features may use browser storage to keep
            saved files or drafts available on the same device.
          </p>

          <p className="text-base leading-7 text-muted-foreground">
            We do not require you to create an account to use the main tools.
            For complete details about how the site handles information, please
            read our{" "}
            <Link
              to="/privacy"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Our approach</h2>

          <p className="text-base leading-7 text-muted-foreground">
            We aim to keep Pak Utility Hub useful, straightforward and easy to
            understand. Each tool is built around a specific everyday task,
            with clear instructions and a preview or result where appropriate.
          </p>

          <p className="text-base leading-7 text-muted-foreground">
            We also aim to improve the tools over time and make them more
            reliable and convenient for people using them from Pakistan and
            elsewhere.
          </p>
        </section>

        <section className="space-y-4 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-xl font-semibold">More information</h2>

          <p className="text-sm leading-6 text-muted-foreground">
            You can review our website policies or contact us if you have a
            question, suggestion or problem with one of the tools.
          </p>

          <div className="flex flex-wrap gap-4 text-sm">
            <Link
              to="/privacy"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Terms of Use
            </Link>

            <Link
              to="/contact"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </article>
    </AppShell>
  );
}
