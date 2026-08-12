import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { CONTACT_EMAIL, canonical } from "@/lib/site";

const title = "Terms of Use";
const description =
  "The simple terms for using the free Pak Utility Tools website, including acceptable use and your responsibility for the files you process.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: `${title} — Pak Utility Tools` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Pak Utility Tools` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/terms") },
    ],
    links: [{ rel: "canonical", href: canonical("/terms") }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <AppShell title="Terms of Use" showBack>
      <article className="space-y-5 text-sm leading-relaxed text-muted-foreground">
        <p className="text-xs">Last updated: August 2026</p>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">1. Acceptance</h2>
          <p>
            By using Pak Utility Tools you agree to these terms. If you do not agree with them, please
            do not use the site.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">2. The service</h2>
          <p>
            Pak Utility Tools is a free set of browser-based utilities provided as-is. Features may
            change, be added or be removed at any time, and the site may be temporarily unavailable.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">3. Your files and content</h2>
          <p>
            You are solely responsible for the files, images, documents and information you process
            with these tools. You confirm that you have the right to use that content and that using
            it does not break any law or infringe anyone else's rights. Because processing happens in
            your browser, we do not review or store your files.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">4. Acceptable use</h2>
          <p>
            Do not use the site to process unlawful material, to attempt to disrupt or overload the
            service, or to reverse-engineer it for malicious purposes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">5. No warranty</h2>
          <p>
            The tools are provided without warranties of any kind. Results such as converted PDFs,
            resized images or generated CVs may not suit every purpose, and browser limitations can
            affect very large files. Always keep your own backup of important originals and check the
            output before relying on it.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">6. Limitation of liability</h2>
          <p>
            To the extent permitted by law, we are not liable for any loss of data, loss of profit or
            other damage arising from use of this free service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">7. Third-party links</h2>
          <p>
            Content you scan or open — for example a link from a QR code — may lead to third-party
            websites that we do not control and are not responsible for.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">8. Changes and contact</h2>
          <p>
            These terms may be updated; the date above shows the latest revision. Questions can be
            sent to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="break-all text-primary underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or via the{" "}
            <Link to="/contact" className="text-primary underline-offset-4 hover:underline">
              contact page
            </Link>
            . See also our{" "}
            <Link to="/privacy" className="text-primary underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </article>
    </AppShell>
  );
}
