import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_EMAIL, canonical } from "@/lib/site";

const title = "Contact Pak Utility Hub";
const description =
  "Get in touch with the Pak Utility Hub team about bugs, feedback or tool suggestions. Compose a message and send it by email.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `${title} — Feedback & Support` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical("/contact") },
    ],
    links: [{ rel: "canonical", href: canonical("/contact") }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const openMail = () => {
    if (!message.trim()) {
      toast.error("Please write a message first");
      return;
    }

    const body = `Name: ${name || "-"}\nEmail: ${email || "-"}\n\n${message}`;

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Pak Utility Hub enquiry",
    )}&body=${encodeURIComponent(body)}`;
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      toast.success("Message copied to clipboard");
    } catch {
      toast.error("Clipboard not available");
    }
  };

  return (
    <AppShell title="Contact" showBack>
      <div className="space-y-6 text-sm leading-relaxed">
        <p className="text-muted-foreground">
          Questions, bug reports and suggestions are welcome. This site has no backend, so the form
          below does not send anything by itself — it prepares your message and opens it in your own
          email app, or you can copy it and email us directly.
        </p>

        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="font-semibold">Email us at</p>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="break-all text-primary underline-offset-4 hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <form
          className="space-y-4 rounded-2xl border border-border bg-card p-4"
          onSubmit={(e) => {
            e.preventDefault();
            openMail();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="c-name">Your name</Label>

            <Input
              id="c-name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="c-email">Your email</Label>

            <Input
              id="c-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="c-msg">Message</Label>

            <Textarea
              id="c-msg"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <Button type="submit">Open in email app</Button>

            <Button type="button" variant="secondary" onClick={() => void copyMessage()}>
              Copy message
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            This page does not save or submit the form to a Pak Utility Hub server. Opening your
            email app passes the composed message to that app; copying it only places it on your
            clipboard.
          </p>
        </form>

        <p className="text-xs text-muted-foreground">
          See our{" "}
          <Link to="/privacy" className="text-primary underline-offset-4 hover:underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link to="/terms" className="text-primary underline-offset-4 hover:underline">
            Terms of Use
          </Link>
          .
        </p>
      </div>
    </AppShell>
  );
}
