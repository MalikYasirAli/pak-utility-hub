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
      { title: "Settings — Pak Utility Tools" },
      {
        name: "description",
        content: "Switch theme, change language between English and Urdu, and read our privacy policy.",
      },
      { property: "og:title", content: "Settings — Pak Utility Tools" },
      { property: "og:description", content: "Theme, language, about and privacy settings." },
      { property: "og:url", content: canonical("/settings") },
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
            <Button variant={lang === "ur" ? "default" : "secondary"} onClick={() => setLang("ur")}>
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
            <AccordionTrigger className="text-base font-semibold">{t("about")}</AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
              Pak Utility Tools is a free, lightweight toolkit for everyday document and image work:
              converting images to PDF, merging, splitting and compressing PDFs, resizing photos,
              building a professional CV and scanning QR codes. Every tool runs entirely inside your
              browser — no account, no uploads, no paid services. Version 1.0.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="privacy" className="border-b-0">
            <AccordionTrigger className="text-base font-semibold">{t("privacy")}</AccordionTrigger>
            <AccordionContent className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              <p>
                We do not collect, transmit or store your personal data on any server. All files you
                open are processed locally on your device using your browser.
              </p>
              <p>
                Files you save appear in "My Files" and are kept in your browser's local storage
                (IndexedDB). Clearing your browser data or the button below removes them permanently.
              </p>
              <p>
                The QR scanner uses your camera only while the scanner screen is open; video frames
                never leave your device.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <nav className="rounded-2xl border border-border bg-card p-4">
          <p className="text-base font-semibold">More information</p>
          <ul className="mt-2 divide-y divide-border/60 text-sm">
            {[
              { to: "/about", label: "About Pak Utility Tools" },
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
