import { canonical } from "@/lib/site";
import { ToolContent, faqJsonLd } from "@/components/ToolContent";
import { toolContent } from "@/lib/tool-content";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Download, Eye, Plus, Trash2, Check } from "lucide-react";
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
import {
  cvToPdfBlob,
  emptyCv,
  newEntry,
  type CvData,
  type CvEntry,
  type CvTemplate,
} from "@/lib/cv";
import { downloadBlob, saveFile } from "@/lib/storage";

export const Route = createFileRoute("/cv-maker")({
  head: () => ({
    meta: [
      { title: "CV Maker — Build a Professional CV" },
      {
        name: "description",
        content:
          "Free CV builder: choose a professional template, add your information and download your CV as PDF.",
      },
      { property: "og:title", content: "CV Maker — Pak Utility Hub" },
      {
        property: "og:description",
        content: "Choose a CV template, create your CV and download it as PDF for free.",
      },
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

type TemplateCategory = "simple" | "normal" | "professional";

type TemplateOption = {
  id: CvTemplate;
  name: string;
  category: TemplateCategory;
  description: string;
};

const templates: TemplateOption[] = [
  {
    id: "minimal",
    name: "Simple",
    category: "simple",
    description: "Clean and simple CV layout",
  },
  {
    id: "classic",
    name: "Normal",
    category: "normal",
    description: "Traditional professional CV",
  },
  {
    id: "modern",
    name: "Professional",
    category: "professional",
    description: "Modern professional CV layout",
  },
];

const professionalTemplates = Array.from({ length: 24 }, (_, index) => ({
  id: `professional-${index + 1}`,
  name: `Professional ${index + 1}`,
}));

function CvMakerPage() {
  const { t } = useSettings();
  const [cv, setCv] = useState<CvData>(emptyCv);
  const [preview, setPreview] = useState(false);
  const [category, setCategory] = useState<TemplateCategory>("professional");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw) {
      try {
        const saved = JSON.parse(raw) as CvData;
        setCv({ ...emptyCv(), ...saved });

        if (saved.template === "minimal") {
          setCategory("simple");
        } else if (saved.template === "classic") {
          setCategory("normal");
        } else {
          setCategory("professional");
        }
      } catch {
        /* ignore corrupt draft */
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
  }, [cv]);

  const set = <K extends keyof CvData>(key: K, value: CvData[K]) => {
    setCv((prev) => ({ ...prev, [key]: value }));
  };

  const updateEntry = (
    section: "education" | "experience" | "references",
    id: string,
    field: keyof CvEntry,
    value: string,
  ) => {
    setCv((prev) => ({
      ...prev,
      [section]: prev[section].map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry,
      ),
    }));
  };

  const addEntry = (
    section: "education" | "experience" | "references",
  ) => {
    setCv((prev) => ({
      ...prev,
      [section]: [...prev[section], newEntry()],
    }));
  };

  const removeEntry = (
    section: "education" | "experience" | "references",
    id: string,
  ) => {
    setCv((prev) => ({
      ...prev,
      [section]: prev[section].filter((entry) => entry.id !== id),
    }));
  };

  const selectTemplate = (template: CvTemplate) => {
    set("template", template);

    if (template === "minimal") {
      setCategory("simple");
    } else if (template === "classic") {
      setCategory("normal");
    } else {
      setCategory("professional");
    }

    toast.success("Template selected");
  };

  const download = async () => {
    if (!cv.name.trim()) {
      toast.error("Please add your name first");
      return;
    }

    try {
      const blob = cvToPdfBlob(cv);
      const filename = `${cv.name
        .trim()
        .replace(/\s+/g, "-")
        .toLowerCase()}-cv.pdf`;

      await saveFile(blob, {
        name: filename,
        kind: "cv",
      });

      downloadBlob(blob, filename);
      toast.success("CV downloaded and saved to My Files");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not create the CV",
      );
    }
  };

  const entrySection = (
    section: "education" | "experience" | "references",
    labels: [string, string, string, string?],
  ) => (
    <div className="space-y-4">
      {cv[section].map((entry, index) => (
        <div
          key={entry.id}
          className="space-y-2 rounded-xl border border-border p-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-muted-foreground">
              #{index + 1}
            </p>

            <Button
              size="icon"
              variant="ghost"
              aria-label="Remove entry"
              onClick={() => removeEntry(section, entry.id)}
            >
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>

          <Input
            placeholder={labels[0]}
            value={entry.a}
            onChange={(event) =>
              updateEntry(section, entry.id, "a", event.target.value)
            }
          />

          <Input
            placeholder={labels[1]}
            value={entry.b}
            onChange={(event) =>
              updateEntry(section, entry.id, "b", event.target.value)
            }
          />

          <Input
            placeholder={labels[2]}
            value={entry.c}
            onChange={(event) =>
              updateEntry(section, entry.id, "c", event.target.value)
            }
          />

          {labels[3] && (
            <Textarea
              placeholder={labels[3]}
              value={entry.d}
              onChange={(event) =>
                updateEntry(section, entry.id, "d", event.target.value)
              }
            />
          )}
        </div>
      ))}

      <Button
        variant="secondary"
        className="w-full"
        onClick={() => addEntry(section)}
      >
        <Plus className="size-4" />
        Add
      </Button>
    </div>
  );

  return (
    <AppShell title={t("cvMaker")} showBack>
      <div className="space-y-4">
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="mb-1">
            <h2 className="text-lg font-bold">Choose your CV template</h2>
          </div>

          <p className="mb-4 text-sm text-muted-foreground">
            Select a style first. You can edit your CV information after
            choosing a template.
          </p>

          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={category === "simple" ? "default" : "secondary"}
              onClick={() => setCategory("simple")}
            >
              Simple
            </Button>

            <Button
              variant={category === "normal" ? "default" : "secondary"}
              onClick={() => setCategory("normal")}
            >
              Normal
            </Button>

            <Button
              variant={
                category === "professional" ? "default" : "secondary"
              }
              onClick={() => setCategory("professional")}
            >
              Professional
            </Button>
          </div>
        </div>

        <TemplatePicker
          category={category}
          selectedTemplate={cv.template}
          onSelect={selectTemplate}
        />

        <Accordion
          type="multiple"
          defaultValue={["personal"]}
          className="rounded-2xl border border-border bg-card px-4"
        >
          <AccordionItem value="personal">
            <AccordionTrigger className="font-semibold">
              Personal Information
            </AccordionTrigger>

            <AccordionContent className="space-y-2">
              <Label htmlFor="cv-name">Full name</Label>

              <Input
                id="cv-name"
                value={cv.name}
                onChange={(event) => set("name", event.target.value)}
              />

              <Input
                placeholder="Job title (e.g. Graphic Designer)"
                value={cv.title}
                onChange={(event) => set("title", event.target.value)}
              />

              <Input
                placeholder="Phone"
                value={cv.phone}
                onChange={(event) => set("phone", event.target.value)}
              />

              <Input
                placeholder="Email"
                type="email"
                value={cv.email}
                onChange={(event) => set("email", event.target.value)}
              />

              <Input
                placeholder="City, Country"
                value={cv.location}
                onChange={(event) => set("location", event.target.value)}
              />

              <Input
                placeholder="Website / LinkedIn"
                value={cv.website}
                onChange={(event) => set("website", event.target.value)}
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="summary">
            <AccordionTrigger className="font-semibold">
              Profile Summary
            </AccordionTrigger>

            <AccordionContent>
              <Textarea
                rows={4}
                placeholder="A short paragraph about your experience and strengths"
                value={cv.summary}
                onChange={(event) => set("summary", event.target.value)}
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="experience">
            <AccordionTrigger className="font-semibold">
              Experience
            </AccordionTrigger>

            <AccordionContent>
              {entrySection("experience", [
                "Job title",
                "Company",
                "Period (2021 – 2024)",
                "Key responsibilities",
              ])}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="education">
            <AccordionTrigger className="font-semibold">
              Education
            </AccordionTrigger>

            <AccordionContent>
              {entrySection("education", [
                "Degree",
                "Institute",
                "Year",
                "Details (optional)",
              ])}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="skills">
            <AccordionTrigger className="font-semibold">
              Skills & Languages
            </AccordionTrigger>

            <AccordionContent className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="skills">
                  Skills (comma separated)
                </Label>

                <Textarea
                  id="skills"
                  value={cv.skills}
                  onChange={(event) =>
                    set("skills", event.target.value)
                  }
                  placeholder="MS Office, Customer Service, Photoshop"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="langs">
                  Languages (comma separated)
                </Label>

                <Input
                  id="langs"
                  value={cv.languages}
                  onChange={(event) =>
                    set("languages", event.target.value)
                  }
                  placeholder="Urdu, English, Punjabi"
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="refs" className="border-b-0">
            <AccordionTrigger className="font-semibold">
              References
            </AccordionTrigger>

            <AccordionContent>
              {entrySection("references", [
                "Name",
                "Position / Company",
                "Phone or email",
              ])}
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            onClick={() => setPreview((value) => !value)}
          >
            <Eye className="size-4" />
            {preview ? "Hide preview" : "Preview CV"}
          </Button>

          <Button onClick={() => void download()}>
            <Download className="size-4" />
            PDF
          </Button>
        </div>

        {preview && <CvPreview cv={cv} />}

        <ToolContent tool="cvMaker" />
      </div>
    </AppShell>
  );
}

function TemplatePicker({
  category,
  selectedTemplate,
  onSelect,
}: {
  category: TemplateCategory;
  selectedTemplate: CvTemplate;
  onSelect: (template: CvTemplate) => void;
}) {
  if (category === "professional") {
    return (
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="mb-3">
          <h3 className="font-bold">Professional templates</h3>

          <p className="text-sm text-muted-foreground">
            Choose a professional layout. More designs can be added here
            later without rebuilding the CV editor.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {professionalTemplates.map((template, index) => {
            const active =
              selectedTemplate === "modern" && index === 0;

            return (
              <button
                key={template.id}
                type="button"
                onClick={() => {
                  if (index === 0) {
                    onSelect("modern");
                  } else {
                    toast.info(
                      "This template slot is ready for its design.",
                    );
                  }
                }}
                className={`rounded-xl border p-2 text-left transition ${
                  active
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="mb-2 aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                  <TemplateMiniPreview variant={index % 6} />
                </div>

                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold">
                    {template.name}
                  </span>

                  {active && (
                    <Check className="size-4 text-primary" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const current = templates.find(
    (template) => template.category === category,
  );

  if (!current) return null;

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h3 className="mb-3 font-bold">
        {category === "simple" ? "Simple template" : "Normal template"}
      </h3>

      <button
        type="button"
        onClick={() => onSelect(current.id)}
        className={`w-full rounded-xl border p-3 text-left ${
          selectedTemplate === current.id
            ? "border-primary ring-2 ring-primary/20"
            : "border-border"
        }`}
      >
        <div className="aspect-[3/4] overflow-hidden rounded-lg bg-muted">
          <TemplateMiniPreview
            variant={category === "simple" ? 5 : 2}
          />
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="font-semibold">{current.name}</p>
            <p className="text-xs text-muted-foreground">
              {current.description}
            </p>
          </div>

          {selectedTemplate === current.id && (
            <Check className="size-5 text-primary" />
          )}
        </div>
      </button>
    </div>
  );
}

function TemplateMiniPreview({ variant }: { variant: number }) {
  const layouts = [
    "bg-primary/10",
    "bg-muted",
    "bg-primary/5",
    "bg-secondary",
    "bg-accent",
    "bg-background",
  ];

  const layout = layouts[variant % layouts.length];

  return (
    <div className={`h-full w-full p-3 ${layout}`}>
      <div className="mb-3 h-5 w-2/3 rounded bg-foreground/20" />

      <div className="mb-4 h-2 w-1/2 rounded bg-foreground/10" />

      <div className="space-y-2">
        <div className="h-2 w-full rounded bg-foreground/10" />
        <div className="h-2 w-5/6 rounded bg-foreground/10" />
        <div className="h-2 w-4/6 rounded bg-foreground/10" />
      </div>

      <div className="mt-5 h-2 w-1/3 rounded bg-foreground/20" />

      <div className="mt-2 space-y-2">
        <div className="h-2 w-full rounded bg-foreground/10" />
        <div className="h-2 w-4/5 rounded bg-foreground/10" />
      </div>

      <div className="mt-5 h-2 w-2/5 rounded bg-foreground/20" />

      <div className="mt-2 space-y-2">
        <div className="h-2 w-full rounded bg-foreground/10" />
        <div className="h-2 w-3/4 rounded bg-foreground/10" />
      </div>
    </div>
  );
}

function CvPreview({ cv }: { cv: CvData }) {
  const list = (value: string) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const Section = ({
    title,
    children,
  }: {
    title: string;
    children: React.ReactNode;
  }) => (
    <section className="mt-4">
      <h3 className="border-b border-primary/50 pb-1 text-xs font-bold uppercase tracking-wider text-primary">
        {title}
      </h3>

      <div className="mt-2 space-y-2 text-sm">
        {children}
      </div>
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
        <p className="text-xl font-black">
          {cv.name || "Your Name"}
        </p>

        {cv.title && (
          <p className="text-sm opacity-90">{cv.title}</p>
        )}

        <p className="mt-1 break-words text-xs opacity-80">
          {[cv.phone, cv.email, cv.location, cv.website]
            .filter(Boolean)
            .join("  |  ")}
        </p>
      </div>

      <div className="p-5">
        {cv.summary && (
          <Section title="Profile Summary">
            {cv.summary}
          </Section>
        )}

        {cv.experience.some((entry) => entry.a || entry.b) && (
          <Section title="Experience">
            {cv.experience
              .filter((entry) => entry.a || entry.b)
              .map((entry) => (
                <div key={entry.id}>
                  <p className="font-semibold">{entry.a}</p>

                  <p className="text-xs italic text-muted-foreground">
                    {[entry.b, entry.c]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>

                  {entry.d && (
                    <p className="text-sm">{entry.d}</p>
                  )}
                </div>
              ))}
          </Section>
        )}

        {cv.education.some((entry) => entry.a || entry.b) && (
          <Section title="Education">
            {cv.education
              .filter((entry) => entry.a || entry.b)
              .map((entry) => (
                <div key={entry.id}>
                  <p className="font-semibold">{entry.a}</p>

                  <p className="text-xs italic text-muted-foreground">
                    {[entry.b, entry.c]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>

                  {entry.d && (
                    <p className="text-sm">{entry.d}</p>
                  )}
                </div>
              ))}
          </Section>
        )}

        {list(cv.skills).length > 0 && (
          <Section title="Skills">
            {list(cv.skills).join("  •  ")}
          </Section>
        )}

        {list(cv.languages).length > 0 && (
          <Section title="Languages">
            {list(cv.languages).join("  •  ")}
          </Section>
        )}

        {cv.references.some((entry) => entry.a) && (
          <Section title="References">
            {cv.references
              .filter((entry) => entry.a)
              .map((entry) => (
                <div key={entry.id}>
                  <p className="font-semibold">{entry.a}</p>

                  <p className="text-xs text-muted-foreground">
                    {[entry.b, entry.c]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              ))}
          </Section>
        )}
      </div>
    </div>
  );
}
