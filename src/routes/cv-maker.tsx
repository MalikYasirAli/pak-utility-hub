import { canonical } from "@/lib/site";
import { ToolContent, faqJsonLd } from "@/components/ToolContent";
import { toolContent } from "@/lib/tool-content";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Download, Eye, Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSettings } from "@/lib/settings";
import { cvToPdfBlob, emptyCv, newEntry, type CvData, type CvEntry, type CvTemplate } from "@/lib/cv";
import { downloadBlob, saveFile } from "@/lib/storage";

export const Route = createFileRoute("/cv-maker")({
  head: () => ({
    meta: [
      { title: "CV Maker — Build a Professional CV" },
      {
        name: "description",
        content:
          "Free CV builder: add education, experience, skills, languages and references, preview it and download a professional PDF.",
      },
      { property: "og:title", content: "CV Maker — Pak Utility Tools" },
      { property: "og:description", content: "Build and download a professional CV as PDF, free." },
      { property: "og:url", content: canonical("/cv-maker") },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(faqJsonLd(toolContent.cvMaker.faqs)),
      },
    ],
    links: [{ rel: "canonical", href: canonical("/cv-maker") }],
  }),
  component: CvMakerPage,
});

const STORAGE_KEY = "put:cv";

const templates: { id: CvTemplate; label: string }[] = [
  { id: "modern", label: "Modern" },
  { id: "classic", label: "Classic" },
  { id: "minimal", label: "Minimal" },
];

function CvMakerPage() {
  const { t } = useSettings();
  const [cv, setCv] = useState<CvData>(emptyCv);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setCv({ ...emptyCv(), ...(JSON.parse(raw) as CvData) });
      } catch {
        /* ignore corrupt draft */
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
  }, [cv]);

  const set = <K extends keyof CvData>(key: K, value: CvData[K]) =>
    setCv((prev) => ({ ...prev, [key]: value }));

  const updateEntry = (
    section: "education" | "experience" | "references",
    id: string,
    field: keyof CvEntry,
    value: string,
  ) =>
    setCv((prev) => ({
      ...prev,
      [section]: prev[section].map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    }));

  const addEntry = (section: "education" | "experience" | "references") =>
    setCv((prev) => ({ ...prev, [section]: [...prev[section], newEntry()] }));

  const removeEntry = (section: "education" | "experience" | "references", id: string) =>
    setCv((prev) => ({ ...prev, [section]: prev[section].filter((e) => e.id !== id) }));

  const download = async () => {
    if (!cv.name.trim()) {
      toast.error("Please add your name first");
      return;
    }
    try {
      const blob = cvToPdfBlob(cv);
      const filename = `${cv.name.trim().replace(/\s+/g, "-").toLowerCase()}-cv.pdf`;
      await saveFile(blob, { name: filename, kind: "cv" });
      downloadBlob(blob, filename);
      toast.success("CV downloaded and saved to My Files");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not create the CV");
    }
  };

  const entrySection = (
    section: "education" | "experience" | "references",
    labels: [string, string, string, string?],
  ) => (
    <div className="space-y-4">
      {cv[section].map((e, i) => (
        <div key={e.id} className="space-y-2 rounded-xl border border-border p-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-muted-foreground">#{i + 1}</p>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Remove entry"
              onClick={() => removeEntry(section, e.id)}
            >
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>
          <Input
            placeholder={labels[0]}
            value={e.a}
            onChange={(ev) => updateEntry(section, e.id, "a", ev.target.value)}
          />
          <Input
            placeholder={labels[1]}
            value={e.b}
            onChange={(ev) => updateEntry(section, e.id, "b", ev.target.value)}
          />
          <Input
            placeholder={labels[2]}
            value={e.c}
            onChange={(ev) => updateEntry(section, e.id, "c", ev.target.value)}
          />
          {labels[3] && (
            <Textarea
              placeholder={labels[3]}
              value={e.d}
              onChange={(ev) => updateEntry(section, e.id, "d", ev.target.value)}
            />
          )}
        </div>
      ))}
      <Button variant="secondary" className="w-full" onClick={() => addEntry(section)}>
        <Plus className="size-4" /> Add
      </Button>
    </div>
  );

  return (
    <AppShell title={t("cvMaker")} showBack>
      <div className="mb-4 rounded-2xl border border-border bg-card p-4">
        <p className="mb-2 font-semibold">Template</p>
        <div className="grid grid-cols-3 gap-2">
          {templates.map((tpl) => (
            <Button
              key={tpl.id}
              variant={cv.template === tpl.id ? "default" : "secondary"}
              onClick={() => set("template", tpl.id)}
            >
              {tpl.label}
            </Button>
          ))}
        </div>
      </div>

      <Accordion
        type="multiple"
        defaultValue={["personal"]}
        className="rounded-2xl border border-border bg-card px-4"
      >
        <AccordionItem value="personal">
          <AccordionTrigger className="font-semibold">Personal Information</AccordionTrigger>
          <AccordionContent className="space-y-2">
            <Label htmlFor="cv-name">Full name</Label>
            <Input id="cv-name" value={cv.name} onChange={(e) => set("name", e.target.value)} />
            <Input
              placeholder="Job title (e.g. Graphic Designer)"
              value={cv.title}
              onChange={(e) => set("title", e.target.value)}
            />
            <Input
              placeholder="Phone"
              value={cv.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
            <Input
              placeholder="Email"
              type="email"
              value={cv.email}
              onChange={(e) => set("email", e.target.value)}
            />
            <Input
              placeholder="City, Country"
              value={cv.location}
              onChange={(e) => set("location", e.target.value)}
            />
            <Input
              placeholder="Website / LinkedIn"
              value={cv.website}
              onChange={(e) => set("website", e.target.value)}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="summary">
          <AccordionTrigger className="font-semibold">Profile Summary</AccordionTrigger>
          <AccordionContent>
            <Textarea
              rows={4}
              placeholder="A short paragraph about your experience and strengths"
              value={cv.summary}
              onChange={(e) => set("summary", e.target.value)}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="experience">
          <AccordionTrigger className="font-semibold">Experience</AccordionTrigger>
          <AccordionContent>
            {entrySection("experience", ["Job title", "Company", "Period (2021 – 2024)", "Key responsibilities"])}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="education">
          <AccordionTrigger className="font-semibold">Education</AccordionTrigger>
          <AccordionContent>
            {entrySection("education", ["Degree", "Institute", "Year", "Details (optional)"])}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="skills">
          <AccordionTrigger className="font-semibold">Skills & Languages</AccordionTrigger>
          <AccordionContent className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="skills">Skills (comma separated)</Label>
              <Textarea
                id="skills"
                value={cv.skills}
                onChange={(e) => set("skills", e.target.value)}
                placeholder="MS Office, Customer Service, Photoshop"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="langs">Languages (comma separated)</Label>
              <Input
                id="langs"
                value={cv.languages}
                onChange={(e) => set("languages", e.target.value)}
                placeholder="Urdu, English, Punjabi"
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="refs" className="border-b-0">
          <AccordionTrigger className="font-semibold">References</AccordionTrigger>
          <AccordionContent>
            {entrySection("references", ["Name", "Position / Company", "Phone or email"])}
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="secondary" onClick={() => setPreview((p) => !p)}>
          <Eye className="size-4" /> {preview ? "Hide preview" : "Preview CV"}
        </Button>
        <Button onClick={() => void download()}>
          <Download className="size-4" /> PDF
        </Button>
      </div>

      {preview && <CvPreview cv={cv} />}
      <ToolContent
        intro={toolContent.cvMaker.intro}
        steps={toolContent.cvMaker.steps}
        faqs={toolContent.cvMaker.faqs}
      />
    </AppShell>
  );
}

function CvPreview({ cv }: { cv: CvData }) {
  const list = (v: string) =>
    v
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className="mt-4">
      <h3 className="border-b border-primary/50 pb-1 text-xs font-bold uppercase tracking-wider text-primary">
        {title}
      </h3>
      <div className="mt-2 space-y-2 text-sm">{children}</div>
    </section>
  );

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
      <div
        className={
          cv.template === "modern"
            ? "bg-gradient-primary p-5 text-primary-foreground"
            : "border-b border-border p-5"
        }
      >
        <p className="text-xl font-black">{cv.name || "Your Name"}</p>
        {cv.title && <p className="text-sm opacity-90">{cv.title}</p>}
        <p className="mt-1 break-words text-xs opacity-80">
          {[cv.phone, cv.email, cv.location, cv.website].filter(Boolean).join("  |  ")}
        </p>
      </div>
      <div className="p-5">
        {cv.summary && <Section title="Profile Summary">{cv.summary}</Section>}
        {cv.experience.some((e) => e.a || e.b) && (
          <Section title="Experience">
            {cv.experience
              .filter((e) => e.a || e.b)
              .map((e) => (
                <div key={e.id}>
                  <p className="font-semibold">{e.a}</p>
                  <p className="text-xs italic text-muted-foreground">
                    {[e.b, e.c].filter(Boolean).join(" · ")}
                  </p>
                  {e.d && <p className="text-sm">{e.d}</p>}
                </div>
              ))}
          </Section>
        )}
        {cv.education.some((e) => e.a || e.b) && (
          <Section title="Education">
            {cv.education
              .filter((e) => e.a || e.b)
              .map((e) => (
                <div key={e.id}>
                  <p className="font-semibold">{e.a}</p>
                  <p className="text-xs italic text-muted-foreground">
                    {[e.b, e.c].filter(Boolean).join(" · ")}
                  </p>
                  {e.d && <p className="text-sm">{e.d}</p>}
                </div>
              ))}
          </Section>
        )}
        {list(cv.skills).length > 0 && (
          <Section title="Skills">{list(cv.skills).join("  •  ")}</Section>
        )}
        {list(cv.languages).length > 0 && (
          <Section title="Languages">{list(cv.languages).join("  •  ")}</Section>
        )}
        {cv.references.some((e) => e.a) && (
          <Section title="References">
            {cv.references
              .filter((e) => e.a)
              .map((e) => (
                <div key={e.id}>
                  <p className="font-semibold">{e.a}</p>
                  <p className="text-xs text-muted-foreground">
                    {[e.b, e.c].filter(Boolean).join(" · ")}
                  </p>
                </div>
              ))}
          </Section>
        )}
      </div>
    </div>
  );
}
