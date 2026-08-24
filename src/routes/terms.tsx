import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { CONTACT_EMAIL, canonical } from "@/lib/site";

const title = "Terms of Use";
const description =
  "Terms of Use for Pak Utility Hub, covering the use of its free browser-based PDF, photo, CV and QR tools.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: `${title} — Pak Utility Hub` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Pak Utility Hub` },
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
      <article className="space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p className="text-xs">Last updated: August 2026</p>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            1. Acceptance
          </h2>
          <p>
            By using Pak Utility Hub, you agree to these Terms of Use. If you
            do not agree with these terms, please do not use the website or
            its tools.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            2. The service
          </h2>
          <p>
            Pak Utility Hub provides free browser-based utilities for common
            document and image tasks, including Image to PDF, PDF Tools, Photo
            Resize, CV Maker and QR Scanner.
          </p>
          <p>
            Features may be changed, added, suspended or removed at any time.
            The website may also be temporarily unavailable because of
            maintenance or technical issues.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            3. Your files and content
          </h2>
          <p>
            You are responsible for the files, images, documents and
            information that you choose to process with Pak Utility Hub.
          </p>
          <p>
            You should only process content that you have the right or
            permission to use. You are responsible for ensuring that your use
            of the tools does not violate applicable laws or another person's
            rights.
          </p>
          <p>
            Supported file processing is designed to take place locally in
            your browser. Pak Utility Hub does not intentionally upload your
            selected files to its own servers for processing.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            4. Acceptable use
          </h2>
          <p>
            Do not use Pak Utility Hub for unlawful activity, to disrupt or
            overload the service, to interfere with other users, or to access
            systems or data without authorization.
          </p>
          <p>
            You must not use the website for malicious purposes or attempt to
            reverse-engineer, abuse or bypass technical protections of the
            service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            5. Tool results and accuracy
          </h2>
          <p>
            The tools are intended for common file-processing tasks. Results
            may vary depending on your browser, device, file type, file size
            and other technical factors.
          </p>
          <p>
            Always review generated PDFs, resized images, CVs and other
            results before submitting or relying on them for important
            purposes. Keep your own backup of important original files.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            6. No warranty
          </h2>
          <p>
            Pak Utility Hub is provided on an "as is" and "as available" basis.
            We do not guarantee that every tool will always be available,
            error-free or suitable for a particular purpose.
          </p>
          <p>
            Browser, device and file-size limitations may affect performance
            or the final result.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            7. Limitation of liability
          </h2>
          <p>
            To the extent permitted by applicable law, Pak Utility Hub and its
            operator are not responsible for losses or damages resulting from
            use of the website or its tools, including loss of data, loss of
            files, loss of profits or problems caused by relying on an output
            without checking it first.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            8. Third-party services and links
          </h2>
          <p>
            Some website features may rely on third-party services or browser
            capabilities. Third-party services have their own terms and
            privacy policies.
          </p>
          <p>
            QR codes or other content processed by the tools may contain links
            to websites operated by third parties. Pak Utility Hub does not
            control those websites and is not responsible for their content,
            security or policies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            9. Privacy
          </h2>
          <p>
            Information about file processing, browser storage, camera access,
            analytics, advertising and other privacy matters is explained in
            our{" "}
            <Link
              to="/privacy"
              className="text-primary underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            10. Changes to these terms
          </h2>
          <p>
            These Terms of Use may be updated when the website, its features or
            its policies change. The "Last updated" date at the top of this
            page indicates the latest revision.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            11. Contact
          </h2>
          <p>
            If you have questions about these Terms of Use, please contact us
            through the{" "}
            <Link
              to="/contact"
              className="text-primary underline-offset-4 hover:underline"
            >
              Contact page
            </Link>
            .
          </p>
          <p>
            You can also email us at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="break-all text-primary underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </article>
    </AppShell>
  );
}
