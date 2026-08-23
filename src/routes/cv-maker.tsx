import { canonical } from "@/lib/site";
import { ToolContent, faqJsonLd } from "@/components/ToolContent";
import { toolContent } from "@/lib/tool-content";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Download,
  Eye,
  Plus,
  Trash2,
  Check,
  Settings2,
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
  type CvData,
  type CvEntry,
  type CvTemplate,
  type CvCustomization,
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
      {
        property: "og:title",
        content: "CV Maker — Pak Utility Hub",
      },
      {
        property: "og:description",
        content:
          "Choose a CV template, create your CV and download it as PDF for free.",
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

type TemplateCategory =
  | "simple"
  | "normal"
  | "professional";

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

const professionalTemplates = Array.from(
  { length: 24 },
  (_, index) => ({
    id: `professional-${index + 1}`,
    name: `Professional ${index + 1}`,
  }),
);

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

function getCustomization(
  cv: CvData,
): CvCustomization {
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
    emptyCv,
  );

  const [preview, setPreview] =
    useState(false);

  const [category, setCategory] =
    useState<TemplateCategory>(
      "professional",
    );

  useEffect(() => {
    const raw =
      localStorage.getItem(STORAGE_KEY);

    if (!raw) return;

    try {
      const saved =
        JSON.parse(raw) as CvData;

      const merged = {
        ...emptyCv(),
        ...saved,
        customization: {
          ...defaultCustomization,
          ...(saved.customization ?? {}),
        },
      };

      setCv(merged);

      if (saved.template === "minimal") {
        setCategory("simple");
      } else if (
        saved.template === "classic"
      ) {
        setCategory("normal");
      } else {
        setCategory("professional");
      }
    } catch {
      /* ignore corrupt draft */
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
    setCv((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateCustomization = <
    K extends keyof CvCustomization
  >(
    key: K,
    value: CvCustomization[K],
  ) => {
    setCv((prev) => ({
      ...prev,
      customization: {
        ...defaultCustomization,
        ...(prev.customization ?? {}),
        [key]: value,
      },
    }));
  };

  const resetCustomization = () => {
    setCv((prev) => ({
      ...prev,
      customization: {
        ...defaultCustomization,
      },
    }));

    toast.success(
      "Customization reset",
    );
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
    setCv((prev) => ({
      ...prev,
      [section]: prev[section].map(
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
    setCv((prev) => ({
      ...prev,
      [section]: [
        ...prev[section],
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
    setCv((prev) => ({
      ...prev,
      [section]: prev[section].filter(
        (entry) => entry.id !== id,
      ),
    }));
  };

  const selectTemplate = (
    template: CvTemplate,
  ) => {
    set("template", template);

    if (template === "minimal") {
      setCategory("simple");
    } else if (
      template === "classic"
    ) {
      setCategory("normal");
    } else {
      setCategory("professional");
    }

    toast.success(
      "Template selected",
    );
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

  const entrySection = (
    section:
      | "education"
      | "experience"
      | "references",
    labels: [
      string,
      string,
      string,
      string?
    ],
  ) => (
    <div className="space-y-4">
      {cv[section].map(
        (entry, index) => (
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
                onClick={() =>
                  removeEntry(
                    section,
                    entry.id,
                  )
                }
              >
                <Trash2 className="size-4 text-destructive" />
              </Button>
            </div>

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
        ),
      )}

      <Button
        variant="secondary"
        className="w-full"
        onClick={() =>
          addEntry(section)
        }
      >
        <Plus className="size-4" />
        Add
      </Button>
    </div>
  );

  return (
    <AppShell
      title={t("cvMaker")}
      showBack
    >
      <div className="space-y-4">
        {/* TEMPLATE SELECTOR */}
        <div className="rounded-2xl border border-border bg-card p-4">
          <h2 className="mb-1 text-lg font-bold">
            Choose your CV template
          </h2>

          <p className="mb-4 text-sm text-muted-foreground">
            Select a style first. You can
            edit your CV information after
            choosing a template.
          </p>

          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={
                category === "simple"
                  ? "default"
                  : "secondary"
              }
              onClick={() =>
                setCategory("simple")
              }
            >
              Simple
            </Button>

            <Button
              variant={
                category === "normal"
                  ? "default"
                  : "secondary"
              }
              onClick={() =>
                setCategory("normal")
              }
            >
              Normal
            </Button>

            <Button
              variant={
                category ===
                "professional"
                  ? "default"
                  : "secondary"
              }
              onClick={() =>
                setCategory(
                  "professional",
                )
              }
            >
              Professional
            </Button>
          </div>
        </div>

        <TemplatePicker
          category={category}
          selectedTemplate={
            cv.template
          }
          onSelect={selectTemplate}
        />

        {/* CUSTOMIZATION */}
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

        {/* CV INFORMATION */}
        <Accordion
          type="multiple"
          defaultValue={[
            "personal",
          ]}
          className="rounded-2xl border border-border bg-card px-4"
        >
          <AccordionItem value="personal">
            <AccordionTrigger className="font-semibold">
              Personal Information
            </AccordionTrigger>

            <AccordionContent className="space-y-2">
              <Label htmlFor="cv-name">
                Full name
              </Label>

              <Input
                id="cv-name"
                value={cv.name}
                onChange={(event) =>
                  set(
                    "name",
                    event.target.value,
                  )
                }
              />

              <Input
                placeholder="Job title (e.g. Graphic Designer)"
                value={cv.title}
                onChange={(event) =>
                  set(
                    "title",
                    event.target.value,
                  )
                }
              />

              <Input
                placeholder="Phone"
                value={cv.phone}
                onChange={(event) =>
                  set(
                    "phone",
                    event.target.value,
                  )
                }
              />

              <Input
                placeholder="Email"
                type="email"
                value={cv.email}
                onChange={(event) =>
                  set(
                    "email",
                    event.target.value,
                  )
                }
              />

              <Input
                placeholder="City, Country"
                value={cv.location}
                onChange={(event) =>
                  set(
                    "location",
                    event.target.value,
                  )
                }
              />

              <Input
                placeholder="Website / LinkedIn"
                value={cv.website}
                onChange={(event) =>
                  set(
                    "website",
                    event.target.value,
                  )
                }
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
              Experience
            </AccordionTrigger>

            <AccordionContent>
              {entrySection(
                "experience",
                [
                  "Job title",
                  "Company",
                  "Period (2021 – 2024)",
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
                  "Details (optional)",
                ],
              )}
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
                    set(
                      "skills",
                      event.target.value,
                    )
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
                    set(
                      "languages",
                      event.target.value,
                    )
                  }
                  placeholder="Urdu, English, Punjabi"
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="refs"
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

        {/* ACTIONS */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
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
            onClick={() =>
              void download()
            }
          >
            <Download className="size-4" />
            PDF
          </Button>
        </div>

        {preview && (
          <CvPreview cv={cv} />
        )}

        <ToolContent tool="cvMaker" />
      </div>
    </AppShell>
  );
}

/* =========================================================
   CUSTOMIZATION PANEL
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
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Settings2 className="size-5" />

          <div>
            <h3 className="font-bold">
              CV Customization
            </h3>

            <p className="text-sm text-muted-foreground">
              Adjust size, position,
              alignment and colors.
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onReset}
        >
          Reset
        </Button>
      </div>

      <div className="space-y-5">
        {/* TEXT ALIGN */}
        <div>
          <Label>
            Text Alignment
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

        {/* POSITION MODE */}
        <div>
          <Label>
            Position Mode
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

        {/* SIZE */}
        <div>
          <Label className="mb-2 block">
            Text Size
          </Label>

          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <Label className="text-xs">
                Name
              </Label>

              <Input
                type="number"
                min="10"
                max="60"
                step="1"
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

            <div className="space-y-1">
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

            <div className="space-y-1">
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

        {/* MANUAL POSITION */}
        {customization.positionMode ===
          "manual" && (
          <div>
            <Label className="mb-2 block">
              Manual Position
            </Label>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">
                  Left / Right
                </Label>

                <Input
                  type="number"
                  min="-100"
                  max="100"
                  step="1"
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

              <div className="space-y-1">
                <Label className="text-xs">
                  Up / Down
                </Label>

                <Input
                  type="number"
                  min="-100"
                  max="100"
                  step="1"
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

            <p className="mt-2 text-xs text-muted-foreground">
              Positive Left / Right moves
              content to the right.
              Positive Up / Down moves
              content downward.
            </p>
          </div>
        )}

        {/* COLORS */}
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
      </div>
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
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1">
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
        className="h-10 w-full cursor-pointer p-1"
      />
    </div>
  );
}

/* =========================================================
   TEMPLATE PICKER
========================================================= */

function TemplatePicker({
  category,
  selectedTemplate,
  onSelect,
}: {
  category: TemplateCategory;
  selectedTemplate: CvTemplate;
  onSelect: (
    template: CvTemplate,
  ) => void;
}) {
  if (
    category ===
    "professional"
  ) {
    return (
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="mb-3">
          <h3 className="font-bold">
            Professional templates
          </h3>

          <p className="text-sm text-muted-foreground">
            Choose a professional
            layout.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {professionalTemplates.map(
            (
              template,
              index,
            ) => {
              const active =
                selectedTemplate ===
                  "modern" &&
                index === 0;

              return (
                <button
                  key={
                    template.id
                  }
                  type="button"
                  onClick={() => {
                    if (
                      index === 0
                    ) {
                      onSelect(
                        "modern",
                      );
                    } else {
                      toast.info(
                        "This professional template is prepared for its design.",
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
                    <TemplateMiniPreview
                      variant={
                        index % 6
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold">
                      {
                        template.name
                      }
                    </span>

                    {active && (
                      <Check className="size-4 text-primary" />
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

  const current =
    templates.find(
      (template) =>
        template.category ===
        category,
    );

  if (!current)
    return null;

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <h3 className="mb-3 font-bold">
        {category ===
        "simple"
          ? "Simple template"
          : "Normal template"}
      </h3>

      <button
        type="button"
        onClick={() =>
          onSelect(
            current.id,
          )
        }
        className={`w-full rounded-xl border p-3 text-left ${
          selectedTemplate ===
          current.id
            ? "border-primary ring-2 ring-primary/20"
            : "border-border"
        }`}
      >
        <div className="aspect-[3/4] overflow-hidden rounded-lg bg-muted">
          <TemplateMiniPreview
            variant={
              category ===
              "simple"
                ? 5
                : 2
            }
          />
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="font-semibold">
              {current.name}
            </p>

            <p className="text-xs text-muted-foreground">
              {
                current.description
              }
            </p>
          </div>

          {selectedTemplate ===
            current.id && (
            <Check className="size-5 text-primary" />
          )}
        </div>
      </button>
    </div>
  );
}

/* =========================================================
   MINI TEMPLATE PREVIEW
========================================================= */

function TemplateMiniPreview({
  variant,
}: {
  variant: number;
}) {
  const layouts = [
    "bg-primary/10",
    "bg-muted",
    "bg-primary/5",
    "bg-secondary",
    "bg-accent",
    "bg-background",
  ];

  const layout =
    layouts[
      variant %
        layouts.length
    ];

  return (
    <div
      className={`h-full w-full p-3 ${layout}`}
    >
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
      .map(
        (item) =>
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
    <div className="mt-4 overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
      <div
        style={pageStyle}
        className={`min-h-[700px] p-6 ${alignClass}`}
      >
        <div
          className={`mb-5 rounded-xl p-5 ${
            cv.template ===
            "modern"
              ? "bg-gradient-primary text-primary-foreground"
              : "border-b"
          }`}
        >
          <p
            style={{
              fontSize:
                customization.nameSize,
            }}
            className="font-black"
          >
            {cv.name ||
              "Your Name"}
          </p>

          {cv.title && (
            <p className="mt-1 text-sm opacity-90">
              {cv.title}
            </p>
          )}

          <p className="mt-1 break-words text-xs opacity-80">
            {[
              cv.phone,
              cv.email,
              cv.location,
              cv.website,
            ]
              .filter(Boolean)
              .join("  |  ")}
          </p>
        </div>

        {cv.summary && (
          <PreviewSection
            title="Profile Summary"
            customization={
              customization
            }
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

        {cv.experience.some(
          (entry) =>
            entry.a ||
            entry.b ||
            entry.c ||
            entry.d,
        ) && (
          <PreviewSection
            title="Experience"
            customization={
              customization
            }
          >
            {cv.experience
              .filter(
                (entry) =>
                  entry.a ||
                  entry.b ||
                  entry.c ||
                  entry.d,
              )
              .map(
                (entry) => (
                  <div
                    key={
                      entry.id
                    }
                    className="mb-4"
                  >
                    <p
                      className="font-semibold"
                      style={{
                        fontSize:
                          customization.bodySize +
                          1,
                      }}
                    >
                      {entry.a}
                    </p>

                    <p className="text-xs italic opacity-70">
                      {[
                        entry.b,
                        entry.c,
                      ]
                        .filter(
                          Boolean,
                        )
                        .join(
                          " · ",
                        )}
                    </p>

                    {entry.d && (
                      <p
                        className="mt-1"
                        style={{
                          fontSize:
                            customization.bodySize,
                        }}
                      >
                        {
                          entry.d
                        }
                      </p>
                    )}
                  </div>
                ),
              )}
          </PreviewSection>
        )}

        {cv.education.some(
          (entry) =>
            entry.a ||
            entry.b ||
            entry.c ||
            entry.d,
        ) && (
          <PreviewSection
            title="Education"
            customization={
              customization
            }
          >
            {cv.education
              .filter(
                (entry) =>
                  entry.a ||
                  entry.b ||
                  entry.c ||
                  entry.d,
              )
              .map(
                (entry) => (
                  <div
                    key={
                      entry.id
                    }
                    className="mb-4"
                  >
                    <p
                      className="font-semibold"
                      style={{
                        fontSize:
                          customization.bodySize +
                          1,
                      }}
                    >
                      {entry.a}
                    </p>

                    <p className="text-xs italic opacity-70">
                      {[
                        entry.b,
                        entry.c,
                      ]
                        .filter(
                          Boolean,
                        )
                        .join(
                          " · ",
                        )}
                    </p>

                    {entry.d && (
                      <p
                        className="mt-1"
                        style={{
                          fontSize:
                            customization.bodySize,
                        }}
                      >
                        {
                          entry.d
                        }
                      </p>
                    )}
                  </div>
                ),
              )}
          </PreviewSection>
        )}

        {list(cv.skills)
          .length > 0 && (
          <PreviewSection
            title="Skills"
            customization={
              customization
            }
          >
            <p
              style={{
                fontSize:
                  customization.bodySize,
              }}
            >
              {list(
                cv.skills,
              ).join(
                "  •  ",
              )}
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
          >
            <p
              style={{
                fontSize:
                  customization.bodySize,
              }}
            >
              {list(
                cv.languages,
              ).join(
                "  •  ",
              )}
            </p>
          </PreviewSection>
        )}

        {cv.references.some(
          (entry) =>
            entry.a ||
            entry.b ||
            entry.c,
        ) && (
          <PreviewSection
            title="References"
            customization={
              customization
            }
          >
            {cv.references
              .filter(
                (entry) =>
                  entry.a ||
                  entry.b ||
                  entry.c,
              )
              .map(
                (entry) => (
                  <div
                    key={
                      entry.id
                    }
                    className="mb-3"
                  >
                    <p
                      className="font-semibold"
                      style={{
                        fontSize:
                          customization.bodySize +
                          1,
                      }}
                    >
                      {entry.a}
                    </p>

                    <p className="text-xs opacity-70">
                      {[
                        entry.b,
                        entry.c,
                      ]
                        .filter(
                          Boolean,
                        )
                        .join(
                          " · ",
                        )}
                    </p>
                  </div>
                ),
              )}
          </PreviewSection>
        )}
      </div>
    </div>
  );
}

function PreviewSection({
  title,
  children,
  customization,
}: {
  title: string;
  children: React.ReactNode;
  customization: CvCustomization;
}) {
  return (
    <section className="mb-5">
      <h3
        style={{
          color: rgbToHex(
            customization.headingColor,
          ),
          fontSize:
            customization.headingSize,
        }}
        className="border-b pb-1 font-bold uppercase tracking-wider"
      >
        {title}
      </h3>

      <div className="mt-2">
        {children}
      </div>
    </section>
  );
}
