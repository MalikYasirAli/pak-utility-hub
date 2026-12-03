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
          <h2 className="text-3xl font-bold tracking-tight">
            About Pak Utility Hub
          </h2>

          <p className="text-base leading-7 text-muted-foreground">
            Pak Utility Hub is a free collection of practical online tools for
            everyday document, photo and QR code tasks. The tools are designed
            to be simple to use on phones, tablets and computers without
            requiring an account or complicated software.
          </p>

        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Explore the tools</h2>
          <p className="text-base leading-7 text-muted-foreground">
            Open a tool directly for the task you need:
          </p>
          <nav aria-label="Pak Utility Hub tools" className="flex flex-wrap gap-4 text-sm">
            <Link to="/image-to-pdf" className="font-medium text-primary underline-offset-4 hover:underline">Image to PDF</Link>
            <Link to="/pdf-tools" className="font-medium text-primary underline-offset-4 hover:underline">PDF Tools</Link>
            <Link to="/photo-resize" className="font-medium text-primary underline-offset-4 hover:underline">Photo Resize</Link>
            <Link to="/cv-maker" className="font-medium text-primary underline-offset-4 hover:underline">CV Maker</Link>
            <Link to="/qr-scanner" className="font-medium text-primary underline-offset-4 hover:underline">QR Scanner</Link>
          </nav>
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
