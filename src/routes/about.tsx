import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { canonical } from "@/lib/site";

const title = "About Pak Utility Tools";
const description =
  "Learn what Pak Utility Tools is: a free browser-based toolkit with image to PDF, PDF tools, photo resize, CV maker and QR scanner.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `${title} — Free Browser Toolkit` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/about") },
    ],
    links: [{ rel: "canonical", href: canonical("/about") }],
  }),
  component: AboutPage,
});

const tools = [
  {
    to: "/image-to-pdf",
    name: "Image to PDF",
    text: "Combine several photos or scans into one PDF, reorder pages, and optionally compress the result before downloading.",
  },
  {
    to: "/pdf-tools",
    name: "PDF Tools",
    text: "Merge multiple PDFs, split out page ranges, reduce file size, and convert PDF pages into images.",
  },
  {
    to: "/photo-resize",
    name: "Photo Resize",
    text: "Resize a photo to custom dimensions or common presets, lock the aspect ratio, and control JPEG quality.",
  },
  {
    to: "/cv-maker",
    name: "CV Maker",
    text: "Fill in your details section by section, choose a template, preview the layout and download a PDF CV.",
  },
  {
    to: "/qr-scanner",
    name: "QR Scanner",
    text: "Scan a QR code with your device camera or upload a QR image, then copy the text or open the link.",
  },
] as const;

function AboutPage() {
  return (
    <AppShell title="About" showBack>
      <article className="space-y-6 text-sm leading-relaxed">
        <p className="text-muted-foreground">
          Pak Utility Tools is a free collection of everyday document and image utilities that run
          directly in your web browser. It was built for people who need to convert, resize or tidy
          up a file quickly — often on a phone — without installing software, creating an account or
          paying for a subscription.
        </p>
        <p className="text-muted-foreground">
          The tools use open-source libraries that work on your device, so the files you choose are
          processed locally in the browser rather than uploaded to a server. Anything you generate
          can be saved to the in-app "My Files" list, which is stored in your browser's own storage.
        </p>

        <h2 className="text-base font-bold">The five main tools</h2>
        <ul className="space-y-3">
          {tools.map((t) => (
            <li key={t.to} className="rounded-2xl border border-border bg-card p-4">
              <Link to={t.to} className="font-semibold text-primary underline-offset-4 hover:underline">
                {t.name}
              </Link>
              <p className="mt-1 text-muted-foreground">{t.text}</p>
            </li>
          ))}
        </ul>

        <h2 className="text-base font-bold">Our approach</h2>
        <p className="text-muted-foreground">
          Version 1 has no login, no paid tiers and no artificial limits. The interface is available
          in English and Urdu, with light and dark themes. If something does not work as expected, or
          you would like another tool added, please use the{" "}
          <Link to="/contact" className="text-primary underline-offset-4 hover:underline">
            contact page
          </Link>
          .
        </p>
      </article>
    </AppShell>
  );
}
