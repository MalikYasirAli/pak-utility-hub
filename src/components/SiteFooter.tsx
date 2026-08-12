import { Link } from "@tanstack/react-router";

const links = [
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Use" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-border/60 pt-5 text-center">
      <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="mt-3 text-xs text-muted-foreground">
        Pak Utility Tools — free browser-based PDF, photo, CV and QR utilities.
      </p>
    </footer>
  );
}
