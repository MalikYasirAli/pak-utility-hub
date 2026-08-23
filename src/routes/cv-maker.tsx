import { canonical } from "@/lib/site";
import { ToolContent, faqJsonLd } from "@/components/ToolContent";
import { toolContent } from "@/lib/tool-content";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Download,
  Eye,
  Plus,
  Trash2,
  Check,
  Settings2,
  ChevronDown,
} from "lucide-react";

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
  professionalTemplates,
  type CvData,
  type CvEntry,
  type CvProfessionalTemplate,
  type CvCustomization,
  type CvTemplate,
} from "@/lib/cv";

import { downloadBlob, saveFile } from "@/lib/storage";

export const Route = createFileRoute("/cv-maker")({
  head: () => ({
    meta: [
      {
        title: "CV Maker — Build a Professional CV",
      },
      {
        name: "description",
        content:
          "Create a professional CV for free. Enter your information, choose from professional templates and download your CV as PDF.",
      },
      {
        property: "og:title",
        content: "CV Maker — Pak Utility Hub",
      },
      {
        property: "og:description",
        content:
          "Create a professional CV and download it as PDF for free.",
      },
      {
        property: "og:url",
        content: canonical("/cv-maker"),
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          faqJsonLd(toolContent.cvMaker.faqs),
        ),
      },
    ],
    links: [
      {
        rel: "canonical",
        href: canonical("/cv-maker"),
      },
    ],
  }),

  component: CvMakerPage,
});

const STORAGE_KEY = "put:cv";

const defaultCustomization: CvCustomization = {
  pageColor: [255, 255, 255],
  textColor: [30, 30, 30],
  headingColor: [40, 60, 90],

  nameSize: 24,
  headingSize: 11.5,
  bodySize: 10,

  textAlign: "left",
  positionMode: "auto",

  offsetX: 0,
  offsetY: 0,
};

function getCustomization(cv: CvData): CvCustomization {
  return {
    ...defaultCustomization,
    ...(cv.customization ?? {}),
  };
}

function rgbToHex(
  color: [number, number, number],
) {
  return (
    "#" +
    color
      .map((value) =>
        Math.max(0, Math.min(255, value))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

function hexToRgb(
  hex: string,
): [number, number, number] {
  const value = hex.replace("#", "");

  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

function CvMakerPage() {
  const { t } = useSettings();

  const [cv, setCv] = useState<CvData>(
    emptyCv(),
  );

  const [showTemplates, setShowTemplates] =
    useState(true);

  const [preview, setPreview] =
    useState(false);

  const [showCustomization, setShowCustomization] =
    useState(false);

  useEffect(() => {
    const raw =
      localStorage.getItem(STORAGE_KEY);

    if (!raw) return;

    try {
      const saved =
        JSON.parse(raw) as CvData;

      const merged: CvData = {
        ...emptyCv(),
        ...saved,
        customization: {
          ...defaultCustomization,
          ...(saved.customization ?? {}),
        },
      };

      setCv(merged);
    } catch {
      // Ignore invalid saved draft.
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cv),
    );
  }, [cv]);

  const set = <
    K extends keyof CvData
  >(
    key: K,
    value: CvData[K],
  ) => {
    setCv((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const updateCustomization = <
    K extends keyof CvCustomization
  >(
    key: K,
    value: CvCustomization[K],
  ) => {
    setCv((previous) => ({
      ...previous,
      customization: {
        ...defaultCustomization,
        ...(previous.customization ?? {}),
        [key]: value,
      },
    }));
  };

  const resetCustomization = () => {
    setCv((previous) => ({
      ...previous,
      customization: {
        ...defaultCustomization,
      },
    }));

    toast.success("Customization reset");
  };

  const updateEntry = (
    section:
      | "education"
      | "experience"
      | "references",
    id: string,
    field: keyof CvEntry,
    value: string,
  ) => {
    setCv((previous) => ({
      ...previous,
      [section]: previous[section].map(
        (entry) =>
          entry.id === id
            ? {
                ...entry,
                [field]: value,
              }
            : entry,
      ),
    }));
  };

  const addEntry = (
    section:
      | "education"
      | "experience"
      | "references",
  ) => {
    setCv((previous) => ({
      ...previous,
      [section]: [
        ...previous[section],
        newEntry(),
      ],
    }));
  };

  const removeEntry = (
    section:
      | "education"
      | "experience"
      | "references",
    id: string,
  ) => {
    setCv((previous) => ({
      ...previous,
      [section]: previous[section].filter(
        (entry) => entry.id !== id,
      ),
    }));
  };

  const selectTemplate = (
    template: CvTemplate,
  ) => {
    set("template", template);

    toast.success("Template selected");
  };

  const download = async () => {
    if (!cv.name.trim()) {
      toast.error(
        "Please add your name first",
      );
      return;
    }

    try {
      const blob = cvToPdfBlob(cv);

      const filename =
        `${cv.name
          .trim()
          .replace(/\s+/g, "-")
          .toLowerCase()}-cv.pdf`;

      await saveFile(blob, {
        name: filename,
        kind: "cv",
      });

      downloadBlob(
        blob,
        filename,
      );

      toast.success(
        "CV downloaded and saved to My Files",
      );
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not create the CV",
      );
    }
  };

  const customization =
    getCustomization(cv);

  const hasPersonalData =
    Boolean(
      cv.name.trim() ||
      cv.title.trim() ||
      cv.email.trim() ||
      cv.phone.trim() ||
      cv.location.trim(),
    );

  const entrySection = (
    section:
      | "education"
      | "experience"
      | "references",
    labels: [
      string,
      string,
      string,
      string?,
    ],
  ) => (
    <div className="space-y-4">
      {cv[section].map(
        (entry, index) => (
          <div
            key={entry.id}
            className="rounded-xl border border-border p-3"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-muted-foreground">
                {labels[0]} #{index + 1}
              </p>

              {cv[section].length > 1 && (
                <Button
                  size="icon"
                  variant="ghost"
                  type="button"
                  aria-label="Remove entry"
                  onClick={() =>
                    removeEntry(
                      section,
                      entry.id,
                    )
                  }
                >
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              )}
            </div>

            <div className="space-y-2">
              <Input
                placeholder={labels[0]}
                value={entry.a}
                onChange={(event) =>
                  updateEntry(
                    section,
                    entry.id,
                    "a",
                    event.target.value,
                  )
                }
              />

              <Input
                placeholder={labels[1]}
                value={entry.b}
                onChange={(event) =>
                  updateEntry(
                    section,
                    entry.id,
                    "b",
                    event.target.value,
                  )
                }
              />

              <Input
                placeholder={labels[2]}
                value={entry.c}
                onChange={(event) =>
                  updateEntry(
                    section,
                    entry.id,
                    "c",
                    event.target.value,
                  )
                }
              />

              {labels[3] && (
                <Textarea
                  placeholder={labels[3]}
                  value={entry.d}
                  onChange={(event) =>
                    updateEntry(
                      section,
                      entry.id,
                      "d",
                      event.target.value,
                    )
                  }
                />
              )}
            </div>
          </div>
        ),
      )}

      <Button
        variant="secondary"
        type="button"
        className="w-full"
        onClick={() =>
          addEntry(section)
        }
      >
        <Plus className="size-4" />
        Add another
      </Button>
    </div>
  );

  return (
    <AppShell
      title={t("cvMaker")}
      showBack
    >
      <div className="space-y-5">

        {/* =================================================
            STEP 1 — CV INFORMATION
        ================================================= */}

        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="mb-2">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">
              Step 1
            </p>

            <h2 className="text-xl font-bold">
              Enter your CV information
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Add your information first. When
              you're ready, choose a professional
              template below.
            </p>
          </div>
        </div>

        <Accordion
          type="multiple"
          defaultValue={[
            "personal",
            "summary",
          ]}
          className="rounded-2xl border border-border bg-card px-4"
        >
          <AccordionItem value="personal">
            <AccordionTrigger className="font-semibold">
              Personal Information
            </AccordionTrigger>

            <AccordionContent className="space-y-3">
              <div>
                <Label htmlFor="cv-name">
                  Full name
                </Label>

                <Input
                  id="cv-name"
                  className="mt-1"
                  placeholder="e.g. Muhammad Ali"
                  value={cv.name}
                  onChange={(event) =>
                    set(
                      "name",
                      event.target.value,
                    )
                  }
                />
              </div>

              <div>
                <Label htmlFor="cv-title">
                  Job title
                </Label>

                <Input
                  id="cv-title"
                  className="mt-1"
                  placeholder="e.g. Graphic Designer"
                  value={cv.title}
                  onChange={(event) =>
                    set(
                      "title",
                      event.target.value,
                    )
                  }
                />
              </div>

              <div>
                <Label>
                  Phone
                </Label>

                <Input
                  className="mt-1"
                  placeholder="e.g. +92 300 1234567"
                  value={cv.phone}
                  onChange={(event) =>
                    set(
                      "phone",
                      event.target.value,
                    )
                  }
                />
              </div>

              <div>
                <Label>
                  Email
                </Label>

                <Input
                  className="mt-1"
                  type="email"
                  placeholder="you@example.com"
                  value={cv.email}
                  onChange={(event) =>
                    set(
                      "email",
                      event.target.value,
                    )
                  }
                />
              </div>

              <div>
                <Label>
                  City / Country
                </Label>

                <Input
                  className="mt-1"
                  placeholder="Lahore, Pakistan"
                  value={cv.location}
                  onChange={(event) =>
                    set(
                      "location",
                      event.target.value,
                    )
                  }
                />
              </div>

              <div>
                <Label>
                  Website / LinkedIn
                </Label>

                <Input
                  className="mt-1"
                  placeholder="linkedin.com/in/yourname"
                  value={cv.website}
                  onChange={(event) =>
                    set(
                      "website",
                      event.target.value,
                    )
                  }
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="summary">
            <AccordionTrigger className="font-semibold">
              Profile Summary
            </AccordionTrigger>

            <AccordionContent>
              <Textarea
                rows={5}
                placeholder="Write a short professional summary about yourself, your experience and your strengths."
                value={cv.summary}
                onChange={(event) =>
                  set(
                    "summary",
                    event.target.value,
                  )
                }
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="experience">
            <AccordionTrigger className="font-semibold">
              Work Experience
            </AccordionTrigger>

            <AccordionContent>
              {entrySection(
                "experience",
                [
                  "Job title",
                  "Company",
                  "Period",
                  "Key responsibilities",
                ],
              )}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="education">
            <AccordionTrigger className="font-semibold">
              Education
            </AccordionTrigger>

            <AccordionContent>
              {entrySection(
                "education",
                [
                  "Degree",
                  "Institute",
                  "Year",
                  "Details",
                ],
              )}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="skills">
            <AccordionTrigger className="font-semibold">
              Skills & Languages
            </AccordionTrigger>

            <AccordionContent className="space-y-4">
              <div>
                <Label>
                  Skills
                </Label>

                <Textarea
                  className="mt-1"
                  placeholder="MS Office, Photoshop, Customer Service, Communication"
                  value={cv.skills}
                  onChange={(event) =>
                    set(
                      "skills",
                      event.target.value,
                    )
                  }
                />

                <p className="mt-1 text-xs text-muted-foreground">
                  Separate skills with commas.
                </p>
              </div>

              <div>
                <Label>
                  Languages
                </Label>

                <Input
                  className="mt-1"
                  placeholder="Urdu, English, Punjabi"
                  value={cv.languages}
                  onChange={(event) =>
                    set(
                      "languages",
                      event.target.value,
                    )
                  }
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="references"
            className="border-b-0"
          >
            <AccordionTrigger className="font-semibold">
              References
            </AccordionTrigger>

            <AccordionContent>
              {entrySection(
                "references",
                [
                  "Name",
                  "Position / Company",
                  "Phone or email",
                ],
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* =================================================
            STEP 2 — TEMPLATE GALLERY
        ================================================= */}

        <div className="rounded-2xl border border-border bg-card">
          <button
            type="button"
            onClick={() =>
              setShowTemplates(
                (value) => !value,
              )
            }
            className="flex w-full items-center justify-between p-4 text-left"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Step 2
              </p>

              <h2 className="text-xl font-bold">
                Choose your professional template
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {hasPersonalData
                  ? "Your information is ready. Choose any template to see your CV design."
                  : "Enter your information above, then choose a template."}
              </p>
            </div>

            <ChevronDown
              className={`size-5 transition-transform ${
                showTemplates
                  ? "rotate-180"
                  : ""
              }`}
            />
          </button>

          {showTemplates && (
            <div className="border-t border-border p-4">
              <TemplateGallery
                selectedTemplate={
                  cv.template
                }
                cv={cv}
                onSelect={
                  selectTemplate
                }
              />
            </div>
          )}
        </div>

        {/* =================================================
            STEP 3 — PREVIEW
        ================================================= */}

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            type="button"
            onClick={() =>
              setPreview(
                (value) => !value,
              )
            }
          >
            <Eye className="size-4" />

            {preview
              ? "Hide preview"
              : "Preview CV"}
          </Button>

          <Button
            type="button"
            onClick={() =>
              void download()
            }
          >
            <Download className="size-4" />
            Download PDF
          </Button>
        </div>

        {preview && (
          <CvPreview cv={cv} />
        )}

        {/* =================================================
            CUSTOMIZATION
        ================================================= */}

        <div className="rounded-2xl border border-border bg-card">
          <button
            type="button"
            onClick={() =>
              setShowCustomization(
                (value) => !value,
              )
            }
            className="flex w-full items-center justify-between p-4 text-left"
          >
            <div className="flex items-center gap-2">
              <Settings2 className="size-5" />

              <div>
                <h3 className="font-bold">
                  Customize your CV
                </h3>

                <p className="text-sm text-muted-foreground">
                  Change colors, text size,
                  alignment and position.
                </p>
              </div>
            </div>

            <ChevronDown
              className={`size-5 transition-transform ${
                showCustomization
                  ? "rotate-180"
                  : ""
              }`}
            />
          </button>

          {showCustomization && (
            <div className="border-t border-border p-4">
              <CustomizationPanel
                customization={
                  customization
                }
                onChange={
                  updateCustomization
                }
                onReset={
                  resetCustomization
                }
              />
            </div>
          )}
        </div>

        <ToolContent tool="cvMaker" />
      </div>
    </AppShell>
  );
}

/* =========================================================
   TEMPLATE GALLERY
========================================================= */

function TemplateGallery({
  selectedTemplate,
  cv,
  onSelect,
}: {
  selectedTemplate: CvTemplate;
  cv: CvData;
  onSelect: (
    template: CvTemplate,
  ) => void;
}) {
  const templates = useMemo(
    () =>
      professionalTemplates,
    [],
  );

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold">
            Professional templates
          </h3>

          <p className="text-xs text-muted-foreground">
            {templates.length} professional
            designs available
          </p>
        </div>

        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          Selected:{" "}
          {getTemplateLabel(
            selectedTemplate,
          )}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {templates.map(
          (template, index) => {
            const active =
              selectedTemplate ===
              template.id;

            return (
              <button
                key={template.id}
                type="button"
                onClick={() =>
                  onSelect(
                    template.id,
                  )
                }
                className={`group overflow-hidden rounded-xl border text-left transition-all ${
                  active
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border hover:border-primary/60 hover:shadow-md"
                }`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-white">
                  <MiniCvTemplate
                    variant={index}
                    cv={cv}
                    template={
                      template.id
                    }
                  />

                  {active && (
                    <div className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
                      <Check className="size-4" />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 p-2">
                  <div>
                    <p className="text-xs font-bold">
                      {template.label}
                    </p>

                    <p className="text-[10px] text-muted-foreground">
                      Professional design
                    </p>
                  </div>

                  {active && (
                    <Check className="size-4 shrink-0 text-primary" />
                  )}
                </div>
              </button>
            );
          },
        )}
      </div>
    </div>
  );
}

function getTemplateLabel(
  template: CvTemplate,
) {
  const found =
    professionalTemplates.find(
      (item) =>
        item.id === template,
    );

  if (found) return found.label;

  if (template === "modern")
    return "Modern";

  if (template === "classic")
    return "Classic";

  return "Minimal";
}

/* =========================================================
   MINI CV TEMPLATE
========================================================= */

function MiniCvTemplate({
  variant,
  cv,
  template,
}: {
  variant: number;
  cv: CvData;
  template: CvProfessionalTemplate;
}) {
  const name =
    cv.name || "Your Name";

  const title =
    cv.title || "Professional";

  const accents = [
    "#243B53",
    "#334E68",
    "#486581",
    "#1F4E5F",
    "#2F6690",
    "#3D5A80",
    "#526D82",
    "#34495E",
    "#355C7D",
    "#2A6F97",
    "#4A5568",
    "#3B6978",
    "#40566B",
    "#596275",
    "#34495E",
    "#28536B",
    "#4B6584",
    "#5D576B",
    "#355070",
    "#2F4858",
    "#4C566A",
    "#3C4A5A",
    "#465362",
    "#3A506B",
    "#263238",
  ];

  const accent =
    accents[
      variant %
        accents.length
    ];

  const isSidebar =
    template.includes("sidebar") ||
    template === "two-column";

  const isBold =
    template === "bold-header" ||
    template === "executive" ||
    template === "modern-executive";

  return (
    <div className="h-full w-full bg-white text-[5px] text-slate-700">
      {isSidebar ? (
        <div className="flex h-full">
          <div
            className="w-[31%] p-2 text-white"
            style={{
              backgroundColor:
                accent,
            }}
          >
            <div className="mb-2 flex size-7 items-center justify-center rounded-full bg-white/20 text-[6px] font-bold">
              {name
                .split(" ")
                .map(
                  (part) =>
                    part[0],
                )
                .slice(0, 2)
                .join("")}
            </div>

            <div className="mb-2 h-1 w-4/5 rounded bg-white/70" />

            <div className="mb-1 h-[3px] w-full rounded bg-white/30" />
            <div className="mb-1 h-[3px] w-4/5 rounded bg-white/30" />
            <div className="mb-3 h-[3px] w-3/5 rounded bg-white/30" />

            <div className="mb-1 h-1 w-1/2 rounded bg-white/70" />

            <div className="mb-1 h-[3px] w-full rounded bg-white/30" />
            <div className="mb-1 h-[3px] w-5/6 rounded bg-white/30" />
            <div className="mb-1 h-[3px] w-4/6 rounded bg-white/30" />
          </div>

          <div className="flex-1 p-3">
            <div className="mb-1 text-[8px] font-black">
              {name}
            </div>

            <div className="mb-3 text-[5px] text-slate-400">
              {title}
            </div>

            <MiniLines />

            <MiniHeading
              accent={accent}
            />

            <MiniLines />

            <MiniHeading
              accent={accent}
            />

            <MiniLines />
          </div>
        </div>
      ) : (
        <div className="h-full p-3">
          {isBold ? (
            <div
              className="mb-3 -mx-3 -mt-3 p-3 text-white"
              style={{
                backgroundColor:
                  accent,
              }}
            >
              <div className="text-[9px] font-black">
                {name}
              </div>

              <div className="mt-1 text-[5px] opacity-80">
                {title}
              </div>

              <div className="mt-2 h-[3px] w-3/4 rounded bg-white/40" />
            </div>
          ) : (
            <>
              <div
                className="mb-1 text-[9px] font-black"
                style={{
                  color: accent,
                }}
              >
                {name}
              </div>

              <div className="mb-2 text-[5px] text-slate-400">
                {title}
              </div>

              <div
                className="mb-3 h-[2px] w-full"
                style={{
                  backgroundColor:
                    accent,
                }}
              />
            </>
          )}

          <MiniHeading
            accent={accent}
          />

          <MiniLines />

          <MiniHeading
            accent={accent}
          />

          <MiniLines />

          <MiniHeading
            accent={accent}
          />

          <MiniLines />

          <MiniHeading
            accent={accent}
          />

          <MiniLines />
        </div>
      )}
    </div>
  );
}

function MiniHeading({
  accent,
}: {
  accent: string;
}) {
  return (
    <div
      className="mb-1 mt-2 h-[4px] w-1/3 rounded"
      style={{
        backgroundColor: accent,
      }}
    />
  );
}

function MiniLines() {
  return (
    <div className="space-y-1">
      <div className="h-[3px] w-full rounded bg-slate-200" />
      <div className="h-[3px] w-11/12 rounded bg-slate-200" />
      <div className="h-[3px] w-4/5 rounded bg-slate-200" />
    </div>
  );
}

/* =========================================================
   CUSTOMIZATION
========================================================= */

function CustomizationPanel({
  customization,
  onChange,
  onReset,
}: {
  customization: CvCustomization;

  onChange: <
    K extends keyof CvCustomization
  >(
    key: K,
    value: CvCustomization[K],
  ) => void;

  onReset: () => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <Label>
          Text alignment
        </Label>

        <div className="mt-2 grid grid-cols-3 gap-2">
          {(
            [
              "left",
              "center",
              "right",
            ] as const
          ).map((align) => (
            <Button
              key={align}
              type="button"
              variant={
                customization.textAlign ===
                align
                  ? "default"
                  : "secondary"
              }
              onClick={() =>
                onChange(
                  "textAlign",
                  align,
                )
              }
            >
              {align
                .charAt(0)
                .toUpperCase() +
                align.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <Label>
          Position
        </Label>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant={
              customization.positionMode ===
              "auto"
                ? "default"
                : "secondary"
            }
            onClick={() =>
              onChange(
                "positionMode",
                "auto",
              )
            }
          >
            Auto
          </Button>

          <Button
            type="button"
            variant={
              customization.positionMode ===
              "manual"
                ? "default"
                : "secondary"
            }
            onClick={() =>
              onChange(
                "positionMode",
                "manual",
              )
            }
          >
            Manual
          </Button>
        </div>
      </div>

      <div>
        <Label className="mb-2 block">
          Text size
        </Label>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <Label className="text-xs">
              Name
            </Label>

            <Input
              type="number"
              min="10"
              max="60"
              value={
                customization.nameSize
              }
              onChange={(event) =>
                onChange(
                  "nameSize",
                  Number(
                    event.target.value,
                  ),
                )
              }
            />
          </div>

          <div>
            <Label className="text-xs">
              Heading
            </Label>

            <Input
              type="number"
              min="6"
              max="30"
              step="0.5"
              value={
                customization.headingSize
              }
              onChange={(event) =>
                onChange(
                  "headingSize",
                  Number(
                    event.target.value,
                  ),
                )
              }
            />
          </div>

          <div>
            <Label className="text-xs">
              Body
            </Label>

            <Input
              type="number"
              min="6"
              max="24"
              step="0.5"
              value={
                customization.bodySize
              }
              onChange={(event) =>
                onChange(
                  "bodySize",
                  Number(
                    event.target.value,
                  ),
                )
              }
            />
          </div>
        </div>
      </div>

      {customization.positionMode ===
        "manual" && (
        <div>
          <Label className="mb-2 block">
            Manual position
          </Label>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs">
                Left / Right
              </Label>

              <Input
                type="number"
                min="-100"
                max="100"
                value={
                  customization.offsetX
                }
                onChange={(event) =>
                  onChange(
                    "offsetX",
                    Number(
                      event.target.value,
                    ),
                  )
                }
              />
            </div>

            <div>
              <Label className="text-xs">
                Up / Down
              </Label>

              <Input
                type="number"
                min="-100"
                max="100"
                value={
                  customization.offsetY
                }
                onChange={(event) =>
                  onChange(
                    "offsetY",
                    Number(
                      event.target.value,
                    ),
                  )
                }
              />
            </div>
          </div>
        </div>
      )}

      <div>
        <Label className="mb-2 block">
          Colors
        </Label>

        <div className="grid grid-cols-3 gap-3">
          <ColorPicker
            label="Text"
            value={rgbToHex(
              customization.textColor,
            )}
            onChange={(value) =>
              onChange(
                "textColor",
                hexToRgb(value),
              )
            }
          />

          <ColorPicker
            label="Heading"
            value={rgbToHex(
              customization.headingColor,
            )}
            onChange={(value) =>
              onChange(
                "headingColor",
                hexToRgb(value),
              )
            }
          />

          <ColorPicker
            label="Page"
            value={rgbToHex(
              customization.pageColor,
            )}
            onChange={(value) =>
              onChange(
                "pageColor",
                hexToRgb(value),
              )
            }
          />
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={onReset}
      >
        Reset customization
      </Button>
    </div>
  );
}

function ColorPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (
    value: string,
  ) => void;
}) {
  return (
    <div>
      <Label className="text-xs">
        {label}
      </Label>

      <Input
        type="color"
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value,
          )
        }
        className="mt-1 h-10 cursor-pointer p-1"
      />
    </div>
  );
}

/* =========================================================
   LIVE CV PREVIEW
========================================================= */

function CvPreview({
  cv,
}: {
  cv: CvData;
}) {
  const customization =
    getCustomization(cv);

  const list = (
    value: string,
  ) =>
    value
      .split(",")
      .map((item) =>
        item.trim(),
      )
      .filter(Boolean);

  const alignClass =
    customization.textAlign ===
    "center"
      ? "text-center"
      : customization.textAlign ===
        "right"
      ? "text-right"
      : "text-left";

  const isSidebar =
    cv.template ===
      "sidebar" ||
    cv.template ===
      "modern-sidebar" ||
    cv.template ===
      "two-column";

  const isBold =
    cv.template ===
      "bold-header" ||
    cv.template ===
      "executive" ||
    cv.template ===
      "modern-executive";

  const accentMap: Record<
    string,
    string
  > = {
    "professional-classic":
      "#283C5A",
    executive: "#232D41",
    corporate: "#1E466E",
    "modern-business":
      "#14708C",
    "clean-professional":
      "#2D5064",
    elegant: "#5A4155",
    "minimal-professional":
      "#373737",
    "two-column":
      "#284A68",
    sidebar: "#234B5F",
    "modern-sidebar":
      "#147878",
    "ats-friendly":
      "#37414C",
    "ats-professional":
      "#23415A",
    timeline: "#324F63",
    academic: "#41485A",
    student: "#2D6078",
    "fresh-graduate":
      "#247982",
    creative: "#784650",
    designer: "#64416E",
    "photo-professional":
      "#2D4B64",
    international:
      "#23505F",
    compact: "#46515D",
    "bold-header":
      "#19466C",
    formal: "#363C46",
    premium: "#594D35",
    "modern-executive":
      "#244E6B",
  };

  const accent =
    accentMap[
      cv.template
    ] ?? "#283C5A";

  const pageStyle = {
    backgroundColor:
      rgbToHex(
        customization.pageColor,
      ),
    color:
      rgbToHex(
        customization.textColor,
      ),
    transform:
      customization.positionMode ===
      "manual"
        ? `translate(${customization.offsetX}px, ${customization.offsetY}px)`
        : undefined,
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-muted p-2 shadow-lg">
      <div
        style={pageStyle}
        className={`min-h-[800px] overflow-hidden ${alignClass}`}
      >
        {isSidebar ? (
          <div className="flex min-h-[800px]">
            <div
              className="w-[30%] p-5 text-white"
              style={{
                backgroundColor:
                  accent,
              }}
            >
              <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-white/15 text-lg font-bold">
                {getInitials(
                  cv.name,
                )}
              </div>

              {cv.phone && (
                <MiniSidebarText>
                  {cv.phone}
                </MiniSidebarText>
              )}

              {cv.email && (
                <MiniSidebarText>
                  {cv.email}
                </MiniSidebarText>
              )}

              {cv.location && (
                <MiniSidebarText>
                  {cv.location}
                </MiniSidebarText>
              )}

              {list(
                cv.skills,
              ).length > 0 && (
                <>
                  <div className="mb-2 mt-6 text-xs font-bold uppercase tracking-widest">
                    Skills
                  </div>

                  {list(
                    cv.skills,
                  )
                    .slice(0, 6)
                    .map(
                      (skill) => (
                        <div
                          key={skill}
                          className="mb-1 text-xs opacity-90"
                        >
                          • {skill}
                        </div>
                      ),
                    )}
                </>
              )}
            </div>

            <div className="flex-1 p-6">
              <PreviewHeader
                cv={cv}
                accent={
                  accent
                }
                sidebar
                customization={
                  customization
                }
              />

              <PreviewContent
                cv={cv}
                customization={
                  customization
                }
                accent={
                  accent
                }
              />
            </div>
          </div>
        ) : (
          <div className="min-h-[800px]">
            <PreviewHeader
              cv={cv}
              accent={accent}
              bold={isBold}
              customization={
                customization
              }
            />

            <div className="p-7">
              <PreviewContent
                cv={cv}
                customization={
                  customization
                }
                accent={accent}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MiniSidebarText({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className="mb-2 break-words text-[10px] leading-relaxed opacity-90">
      {children}
    </p>
  );
}

function PreviewHeader({
  cv,
  accent,
  bold = false,
  sidebar = false,
  customization,
}: {
  cv: CvData;
  accent: string;
  bold?: boolean;
  sidebar?: boolean;
  customization: CvCustomization;
}) {
  if (bold) {
    return (
      <div
        className="p-7 text-white"
        style={{
          backgroundColor:
            accent,
        }}
      >
        <p
          className="font-black"
          style={{
            fontSize:
              customization.nameSize,
          }}
        >
          {cv.name ||
            "Your Name"}
        </p>

        {cv.title && (
          <p className="mt-1 text-sm opacity-90">
            {cv.title}
          </p>
        )}

        <ContactLine
          cv={cv}
        />
      </div>
    );
  }

  if (sidebar) {
    return (
      <div className="mb-5 border-b pb-4">
        <p
          className="font-black"
          style={{
            color: accent,
            fontSize:
              customization.nameSize,
          }}
        >
          {cv.name ||
            "Your Name"}
        </p>

        {cv.title && (
          <p className="mt-1 text-sm opacity-70">
            {cv.title}
          </p>
        )}

        <ContactLine
          cv={cv}
        />
      </div>
    );
  }

  return (
    <div
      className="p-7"
      style={{
        borderBottom:
          `4px solid ${accent}`,
      }}
    >
      <p
        className="font-black"
        style={{
          color: accent,
          fontSize:
            customization.nameSize,
        }}
      >
        {cv.name ||
          "Your Name"}
      </p>

      {cv.title && (
        <p className="mt-1 text-sm opacity-70">
          {cv.title}
        </p>
      )}

      <ContactLine
        cv={cv}
      />
    </div>
  );
}

function ContactLine({
  cv,
}: {
  cv: CvData;
}) {
  const contact = [
    cv.phone,
    cv.email,
    cv.location,
    cv.website,
  ]
    .filter(Boolean)
    .join("  |  ");

  if (!contact) return null;

  return (
    <p className="mt-3 break-words text-[10px] opacity-70">
      {contact}
    </p>
  );
}

function PreviewContent({
  cv,
  customization,
  accent,
}: {
  cv: CvData;
  customization: CvCustomization;
  accent: string;
}) {
  const list = (
    value: string,
  ) =>
    value
      .split(",")
      .map((item) =>
        item.trim(),
      )
      .filter(Boolean);

  return (
    <div className="space-y-5">
      {cv.summary && (
        <PreviewSection
          title="Profile Summary"
          customization={
            customization
          }
          accent={accent}
        >
          <p
            style={{
              fontSize:
                customization.bodySize,
            }}
          >
            {cv.summary}
          </p>
        </PreviewSection>
      )}

      <PreviewEntries
        title="Experience"
        entries={
          cv.experience
        }
        customization={
          customization
        }
        accent={accent}
      />

      <PreviewEntries
        title="Education"
        entries={
          cv.education
        }
        customization={
          customization
        }
        accent={accent}
      />

      {list(cv.skills)
        .length > 0 && (
        <PreviewSection
          title="Skills"
          customization={
            customization
          }
          accent={accent}
        >
          <p
            style={{
              fontSize:
                customization.bodySize,
            }}
          >
            {list(
              cv.skills,
            ).join("  •  ")}
          </p>
        </PreviewSection>
      )}

      {list(
        cv.languages,
      ).length > 0 && (
        <PreviewSection
          title="Languages"
          customization={
            customization
          }
          accent={accent}
        >
          <p
            style={{
              fontSize:
                customization.bodySize,
            }}
          >
            {list(
              cv.languages,
            ).join("  •  ")}
          </p>
        </PreviewSection>
      )}

      <PreviewEntries
        title="References"
        entries={
          cv.references
        }
        customization={
          customization
        }
        accent={accent}
        references
      />
    </div>
  );
}

function PreviewEntries({
  title,
  entries,
  customization,
  accent,
  references = false,
}: {
  title: string;
  entries: CvEntry[];
  customization: CvCustomization;
  accent: string;
  references?: boolean;
}) {
  const filled =
    entries.filter(
      (entry) =>
        entry.a ||
        entry.b ||
        entry.c ||
        entry.d,
    );

  if (!filled.length)
    return null;

  return (
    <PreviewSection
      title={title}
      customization={
        customization
      }
      accent={accent}
    >
      {filled.map(
        (entry) => (
          <div
            key={entry.id}
            className="mb-4"
          >
            <p
              className="font-bold"
              style={{
                fontSize:
                  customization.bodySize +
                  1,
              }}
            >
              {entry.a}
            </p>

            <p className="text-xs italic opacity-65">
              {[
                entry.b,
                entry.c,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>

            {!references &&
              entry.d && (
                <p
                  className="mt-1"
                  style={{
                    fontSize:
                      customization.bodySize,
                  }}
                >
                  {entry.d}
                </p>
              )}
          </div>
        ),
      )}
    </PreviewSection>
  );
}

function PreviewSection({
  title,
  children,
  customization,
  accent,
}: {
  title: string;
  children: React.ReactNode;
  customization: CvCustomization;
  accent: string;
}) {
  return (
    <section>
      <h3
        style={{
          color: accent,
          fontSize:
            customization.headingSize,
        }}
        className="border-b pb-1 font-bold uppercase tracking-widest"
      >
        {title}
      </h3>

      <div className="mt-3">
        {children}
      </div>
    </section>
  );
}

function getInitials(
  name: string,
) {
  const value =
    name.trim();

  if (!value)
    return "CV";

  return value
    .split(/\s+/)
    .map(
      (part) =>
        part[0],
    )
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
