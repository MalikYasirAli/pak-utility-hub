import { canonical } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSettings } from "@/lib/settings";
import { clearAll } from "@/lib/storage";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Pak Utility Hub" },
      {
        name: "description",
        content:
          "Manage theme and language settings, review information about Pak Utility Hub, and access the Privacy Policy and Terms of Use.",
      },
      {
        property: "og:title",
        content: "Settings — Pak Utility Hub",
      },
      {
        property: "og:description",
        content:
          "Manage theme and language settings and review information about Pak Utility Hub.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: canonical("/settings"),
      },
    ],
    links: [{ rel: "canonical", href: canonical("/settings") }],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { t, theme, setTheme, lang, setLang } = useSettings();

  return (
    <AppShell title={t("settings")}>
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
          <Label htmlFor="theme-switch" className="text-base font-semibold">
            {t("darkMode")}
          </Label>

          <Switch
            id="theme-switch"
            checked={theme === "dark"}
            onCheckedChange={(v) => setTheme(v ? "dark" : "light")}
          />
        </div>

        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-base font-semibold">{t("language")}</p>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button
              variant={lang === "en" ? "default" : "secondary"}
              onClick={() => setLang("en")}
            >
              English
            </Button>

            <Button
              variant={lang === "ur" ? "default" : "secondary"}
              onClick={() => setLang("ur")}
            >
              اردو
            </Button>
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border border-border bg-card px-4"
        >
          <AccordionItem value="about" className="border-b-0">
            <AccordionTrigger className="text-base font-semibold">
              {t("about")}
            </AccordionTrigger>

            <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
              Pak Utility Hub is a free, browser-based collection of practical
              tools for everyday document and image tasks. The main tools
              include Image to PDF, PDF Tools, Photo Resize, CV Maker and QR
              Scanner. No account is required to use the main tools.

              <br />
              <br />

              Supported file processing is designed to happen locally in your
              browser. Some features may use browser storage on your device for
              saved files, settings or drafts.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="privacy" className="border-b-0">
            <AccordionTrigger className="text-base font-semibold">
              {t("privacy")}
            </AccordionTrigger>

            <AccordionContent className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              <p>
                Supported file processing is designed to take place locally in
                your browser. Files selected for these tools are not uploaded to
                Pak Utility Hub servers for processing.
              </p>

              <p>
                Files you save through My Files are kept in your browser's
                IndexedDB storage on your device. Your theme, language
                preferences and CV draft data may also be stored locally.
              </p>

              <p>
                The QR Scanner requests camera access only when you choose to
                start the camera. Camera frames are processed in the browser
                and are not recorded or uploaded by Pak Utility Hub.
              </p>

              <p>
                Pak Utility Hub may use third-party services such as analytics,
                advertising and hosting services. These services may process
                technical information according to their own policies.
              </p>

              <p>
                For complete information about file processing, browser
                storage, camera access, analytics, advertising and third-party
                services, please read our{" "}
                <Link
                  to="/privacy"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <nav
          aria-label="More information"
          className="rounded-2xl border border-border bg-card p-4"
        >
          <p className="text-base font-semibold">More information</p>

          <ul className="mt-2 divide-y divide-border/60 text-sm">
            {[
              { to: "/about", label: "About Pak Utility Hub" },
              { to: "/contact", label: "Contact us" },
              { to: "/privacy", label: "Privacy Policy" },
              { to: "/terms", label: "Terms of Use" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="block py-2.5 font-medium text-primary underline-offset-4 hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          variant="destructive"
          className="w-full"
          onClick={async () => {
            await clearAll();
            toast.success("All saved files removed");
          }}
        >
          Clear all saved files
        </Button>
      </div>
    </AppShell>
  );
}
