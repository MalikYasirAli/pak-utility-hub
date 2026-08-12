import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { CONTACT_EMAIL, canonical } from "@/lib/site";

const title = "Privacy Policy";
const description =
  "How Pak Utility Tools handles your files: local in-browser processing, browser storage for saved files, no account required in Version 1.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `${title} — Pak Utility Tools` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Pak Utility Tools` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/privacy") },
    ],
    links: [{ rel: "canonical", href: canonical("/privacy") }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <AppShell title="Privacy Policy" showBack>
      <article className="space-y-5 text-sm leading-relaxed text-muted-foreground">
        <p className="text-xs">Last updated: August 2026</p>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">File processing</h2>
          <p>
            The tools on this site — Image to PDF, PDF Tools, Photo Resize, CV Maker and QR Scanner —
            process your files locally in your browser using open-source JavaScript libraries. The
            documents, images and CV details you select are not uploaded to us for processing.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">Local browser storage</h2>
          <p>
            Files you choose to save appear in "My Files" and are kept in your browser's IndexedDB
            storage on your device. Your theme and language preferences, and CV draft data, are kept
            in local storage in the same way. You can remove everything at any time from the{" "}
            <Link to="/settings" className="text-primary underline-offset-4 hover:underline">
              Settings
            </Link>{" "}
            page or by clearing your browser data for this site.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">Camera access</h2>
          <p>
            The QR Scanner asks for camera permission only while that page is open and only when you
            press "Start camera". Video frames are read in the browser to detect a code and are not
            recorded or transmitted.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">Accounts</h2>
          <p>
            Version 1 of Pak Utility Tools has no login or user accounts. We do not ask you to create
            a profile and we do not collect names, email addresses or payment details through the
            tools.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">Hosting and technical data</h2>
          <p>
            The site is served by a third-party hosting provider, which may record standard technical
            request information such as IP address, browser type and requested page in its own server
            logs. That processing is controlled by the hosting provider. We do not operate our own
            analytics, advertising or tracking scripts on this site at this time. If that changes,
            this page will be updated first.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">Contact</h2>
          <p>
            For privacy questions, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="break-all text-primary underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or use the{" "}
            <Link to="/contact" className="text-primary underline-offset-4 hover:underline">
              contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </AppShell>
  );
}
