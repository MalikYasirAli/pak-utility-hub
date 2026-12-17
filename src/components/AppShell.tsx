import { Link, useRouterState } from "@tanstack/react-router";
import { FolderOpen, Home, Settings as SettingsIcon, ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { useSettings } from "@/lib/settings";
import { SiteFooter } from "@/components/SiteFooter";

export function AppShell({
  children,
  title,
  showBack = false,
}: {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
}) {
  const { t, lang } = useSettings();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const nav = [
    { to: "/", icon: Home, label: t("home") },
    { to: "/files", icon: FolderOpen, label: t("myFiles") },
    { to: "/settings", icon: SettingsIcon, label: t("settings") },
  ] as const;

  return (
    <div className="min-h-screen bg-background" dir={lang === "ur" ? "rtl" : "ltr"}>
      <a
        href="#main-content"
        className="sr-only absolute left-4 top-4 z-50 rounded-md bg-background px-4 py-2 text-foreground shadow focus:not-sr-only"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-4 py-3">
          {showBack ? (
            <Link
              to="/"
              aria-label={t("back")}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground transition-colors hover:bg-accent"
            >
              <ChevronLeft className="size-5 rtl:rotate-180" />
            </Link>
          ) : (
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-primary text-sm font-bold text-primary-foreground">
              PK
            </span>
          )}
          <h1 className="truncate text-base font-bold tracking-tight sm:text-lg">
            {title ?? t("appName")}
          </h1>
          <span className="w-9 shrink-0" />
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-3xl px-4 pb-28 pt-4">
        {children}
        <SiteFooter />
      </main>

      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border/60 bg-background/95 backdrop-blur"
      >
        <div className="mx-auto grid max-w-3xl grid-cols-3">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center gap-1 py-2.5 text-xs font-medium transition-colors ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
                aria-current={active ? "page" : undefined}
              >
                <item.icon className={`size-5 ${active ? "scale-110" : ""} transition-transform`} />
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="h-[env(safe-area-inset-bottom)]" />
      </nav>
    </div>
  );
}
