import { createFileRoute, Link } from "@tanstack/react-router";
import { CONTACT_EMAIL, canonical } from "@/lib/site";
import { AppShell } from "@/components/AppShell";

const title = "Privacy Policy";
const description =
  "Privacy Policy for Pak Utility Hub, including local file processing, browser storage, camera access, analytics and advertising.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `${title} — Pak Utility Hub` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Pak Utility Hub` },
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
          <h2 className="text-base font-bold text-foreground">
            File processing
          </h2>
          <p>
            The tools on Pak Utility Hub — Image to PDF, PDF Tools, Photo Resize,
            CV Maker and QR Scanner — are designed to process supported files
            locally in your browser. Files selected for these tools are not
            uploaded to Pak Utility Hub servers for processing.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            Local browser storage
          </h2>
          <p>
            Files you choose to save appear in "My Files" and are kept in your
            browser's IndexedDB storage on your device. Your theme and language
            preferences, and CV draft data, may also be stored locally in your
            browser.
          </p>
          <p>
            You can remove saved files using the{" "}
            <Link
              to="/settings"
              className="text-primary underline-offset-4 hover:underline"
            >
              Settings
            </Link>{" "}
            page or by clearing your browser data for this site.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            Camera access
          </h2>
          <p>
            The QR Scanner requests camera permission only when you choose to
            start the camera. Camera frames are processed in the browser to
            detect QR codes and are not recorded or uploaded by Pak Utility Hub.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            Accounts and information you provide
          </h2>
          <p>
            Version 1 of Pak Utility Hub does not require a user account.
            The tools do not require you to provide a name, password or payment
            information to use them.
          </p>
          <p>
            If you contact us by email or through the contact page, the
            information you provide may be used to respond to your request.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            Analytics and advertising
          </h2>
          <p>
            Pak Utility Hub may use third-party services such as Google
            Analytics to understand website usage and improve the service.
            These services may process technical information about visits,
            devices, browsers and interactions according to their own policies.
          </p>
          <p>
            Pak Utility Hub may also display advertising through Google
            AdSense. Google and its advertising partners may use cookies,
            web beacons, IP addresses or similar technologies in connection
            with advertising and measurement. Third parties may place and
            read cookies on visitors' browsers as a result of advertising
            services.
          </p>
          <p>
            Google may use advertising cookies to help serve and measure
            relevant advertisements. Users can manage available advertising
            preferences through Google's advertising controls.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            Hosting and technical data
          </h2>
          <p>
            Pak Utility Hub is hosted by a third-party hosting provider.
            Hosting infrastructure may process standard technical information
            required to deliver the website, such as IP address, browser type,
            requested pages and request times.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            Third-party services
          </h2>
          <p>
            Third-party services used by the website may have their own privacy
            policies and terms. Their handling of information is governed by
            those policies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">
            Contact
          </h2>
          <p>
            For privacy questions, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="break-all text-primary underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            or use the{" "}
            <Link
              to="/contact"
              className="text-primary underline-offset-4 hover:underline"
            >
              contact page
            </Link>
            .
          </p>
        </section>
      </article>
    </AppShell>
  );
}
