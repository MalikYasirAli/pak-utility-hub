import { canonical } from "@/lib/site";
import { ToolContent, faqJsonLd } from "@/components/ToolContent";
import { toolContent } from "@/lib/tool-content";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, useRef } from "react";
import { toast } from "sonner";
import {
  Download,
  Eye,
  Plus,
  Trash2,
  Check,
  Settings2,
  ChevronDown,
  RotateCcw,
  Upload,
  Crop,
  ZoomIn,
  ZoomOut,
  Move,
  X,
  FileText,
} from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";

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
        title: "CV Maker — Build a Professional CV — Pak Utility Hub",
      },
      {
        name: "description",
        content:
          "Create a professional CV for free. Enter your information, choose from 25 professional templates and download your CV as PDF.",
      },
      {
        property: "og:title",
        content: "CV Maker — Pak Utility Hub",
      },
      {
        property: "og:description",
        content:
          "Create a professional CV with 25 different layouts and download it as PDF for free.",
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
  autoAdjust: true,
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
        Math.max(
          0,
          Math.min(255, value),
        )
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

function hexToRgb(
  hex: string,
): [number, number, number] {
  const value =
    hex.replace("#", "");

  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

/* =========================================================
   PHOTO EDITOR COMPONENT
========================================================= */

function PhotoEditor({
  photo,
  onSave,
  onCancel,
}: {
  photo: string;
  onSave: (editedPhoto: string) => void;
  onCancel: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const applyEdits = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = photo;
    img.onload = () => {
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      
      canvas.width = containerWidth;
      canvas.height = containerHeight;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const baseSize = Math.min(containerWidth, containerHeight) * 0.8;
      const size = baseSize * zoom;
      
      const x = (containerWidth - size) / 2 + position.x;
      const y = (containerHeight - size) / 2 + position.y;

      ctx.save();
      ctx.beginPath();
      ctx.arc(containerWidth / 2, containerHeight / 2, baseSize / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      ctx.drawImage(img, x, y, size, size);
      ctx.restore();

      ctx.beginPath();
      ctx.arc(containerWidth / 2, containerHeight / 2, baseSize / 2, 0, Math.PI * 2);
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.stroke();
    };
  };

  useEffect(() => {
    applyEdits();
  }, [photo, zoom, position]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const saveEdits = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const edited = canvas.toDataURL('image/jpeg', 0.9);
    onSave(edited);
    toast.success('Photo updated successfully!');
  };

  const resetEdits = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
    toast.info('Photo reset to original');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">Edit Photo</h3>
          <button
            onClick={onCancel}
            className="rounded-full p-1 hover:bg-gray-100"
          >
            <X className="size-5" />
          </button>
        </div>

        <div
          ref={containerRef}
          className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-full border-2 border-primary"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <canvas
            ref={canvasRef}
            className="size-full cursor-move"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="rounded-full border-2 border-dashed border-white/30 size-full" />
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <Label className="flex items-center gap-2">
              <ZoomIn className="size-4" />
              Zoom
              <ZoomOut className="size-4 ml-2" />
            </Label>
            <Slider
              min={0.5}
              max={2}
              step={0.05}
              value={[zoom]}
              onValueChange={(val) => setZoom(val[0] ?? 1)}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="flex items-center gap-2">
              <Move className="size-4" />
              Position (Drag image to adjust)
            </Label>
            <p className="text-xs text-muted-foreground">
              Click and drag the image to reposition
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={resetEdits}
            >
              Reset
            </Button>
            <Button
              type="button"
              className="flex-1"
              onClick={saveEdits}
            >
              <Check className="size-4" />
              Apply
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

function CvMakerPage() {
  const { t } = useSettings();

  const [cv, setCv] =
    useState<CvData>(
      emptyCv(),
    );

  const [showTemplates, setShowTemplates] =
    useState(true);

  const [preview, setPreview] =
    useState(false);

  const [showCustomization, setShowCustomization] =
    useState(false);

  const [showPhotoEditor, setShowPhotoEditor] =
    useState(false);

  useEffect(() => {
    const raw =
      localStorage.getItem(
        STORAGE_KEY,
      );

    if (!raw) return;

    try {
      const saved =
        JSON.parse(raw) as CvData;

      setCv({
        ...emptyCv(),
        ...saved,
        customization: {
          ...defaultCustomization,
          ...(saved.customization ?? {}),
        },
      });
    } catch {
      localStorage.removeItem(
        STORAGE_KEY,
      );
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

  const resetCustomization =
    () => {
      setCv((previous) => ({
        ...previous,
        customization: {
          ...defaultCustomization,
        },
      }));

      toast.success(
        "Customization reset",
      );
    };

  const startNewCv = () => {
    const confirmed =
      window.confirm(
        "Clear all saved CV information and start a new CV?",
      );

    if (!confirmed) return;

    const fresh = emptyCv();

    localStorage.removeItem(
      STORAGE_KEY,
    );

    setCv(fresh);
    setPreview(false);

    toast.success(
      "Saved CV information cleared",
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
    setCv((previous) => ({
      ...previous,
      [section]:
        previous[section].map(
          (entry) =>
            entry.id === id
              ? {
                  ...entry,
                  [field]:
                    value,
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
      [section]:
        previous[section].filter(
          (entry) =>
            entry.id !== id,
        ),
    }));
  };

  const selectTemplate = (
    template: CvTemplate,
  ) => {
    set("template", template);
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
      const blob =
        cvToPdfBlob(cv);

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

  const getPhotoShape = (templateId: string): 'circle' | 'square' | 'rounded' => {
    const template = professionalTemplates.find(t => t.id === templateId);
    return template?.photoShape || 'circle';
  };

  const photoShape = getPhotoShape(cv.template as string);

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
                {labels[0]} #
                {index + 1}
              </p>

              {cv[section].length >
                1 && (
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
                placeholder={
                  labels[0]
                }
                value={entry.a}
                onChange={(event) =>
                  updateEntry(
                    section,
                    entry.id,
                    "a",
                    event.target
                      .value,
                  )
                }
              />

              <Input
                placeholder={
                  labels[1]
                }
                value={entry.b}
                onChange={(event) =>
                  updateEntry(
                    section,
                    entry.id,
                    "b",
                    event.target
                      .value,
                  )
                }
              />

              <Input
                placeholder={
                  labels[2]
                }
                value={entry.c}
                onChange={(event) =>
                  updateEntry(
                    section,
                    entry.id,
                    "c",
                    event.target
                      .value,
                  )
                }
              />

              {labels[3] && (
                <Textarea
                  placeholder={
                    labels[3]
                  }
                  value={entry.d}
                  onChange={(event) =>
                    updateEntry(
                      section,
                      entry.id,
                      "d",
                      event.target
                        .value,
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

        {/* STEP 1 */}

        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Step 1
              </p>

              <h2 className="text-xl font-bold">
                Enter your CV information
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Add your information first.
                Your draft is saved locally in
                this browser so you can continue
                later.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={
                startNewCv
              }
            >
              <RotateCcw className="size-4" />
              New CV
            </Button>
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
                      event.target
                        .value,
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
                  placeholder="e.g. Computer Operator"
                  value={cv.title}
                  onChange={(event) =>
                    set(
                      "title",
                      event.target
                        .value,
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
                  placeholder="+92 300 1234567"
                  value={cv.phone}
                  onChange={(event) =>
                    set(
                      "phone",
                      event.target
                        .value,
                    )
                  }
                />
              </div>

              {/* PROFILE PICTURE UPLOAD - UPDATED */}
              <div>
                <Label>Profile Picture</Label>
                
                <div className="mt-1 flex items-center gap-4">
                  {/* Preview with template shape */}
                  {cv.photo && (
                    <div 
                      className={`size-16 overflow-hidden border-2 border-primary ${
                        photoShape === 'circle' ? 'rounded-full' : 
                        photoShape === 'rounded' ? 'rounded-xl' : 
                        ''
                      }`}
                    >
                      <img 
                        src={cv.photo} 
                        alt="Profile" 
                        className="size-full object-cover"
                      />
                    </div>
                  )}
                  
                  {/* Upload Button */}
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/png, image/jpeg, image/jpg, image/webp"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        
                        const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
                        if (!validTypes.includes(file.type)) {
                          toast.error('Please upload PNG, JPG, or WebP format');
                          return;
                        }
                        
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          const base64 = event.target?.result as string;
                          
                          const img = new Image();
                          img.src = base64;
                          img.onload = () => {
                            const canvas = document.createElement('canvas');
                            const MAX_SIZE = 400;
                            let width = img.width;
                            let height = img.height;
                            
                            if (width > height) {
                              if (width > MAX_SIZE) {
                                height = (height / width) * MAX_SIZE;
                                width = MAX_SIZE;
                              }
                            } else {
                              if (height > MAX_SIZE) {
                                width = (width / height) * MAX_SIZE;
                                height = MAX_SIZE;
                              }
                            }
                            
                            canvas.width = width;
                            canvas.height = height;
                            const ctx = canvas.getContext('2d');
                            ctx?.drawImage(img, 0, 0, width, height);
                            
                            const compressed = canvas.toDataURL('image/jpeg', 0.8);
                            set('photo', compressed);
                            toast.success('Photo uploaded successfully!');
                          };
                        };
                        reader.readAsDataURL(file);
                      }}
                      className="absolute inset-0 cursor-pointer opacity-0"
                    />
                    
                    <Button type="button" variant="secondary" size="sm">
                      <Upload className="mr-1 size-4" />
                      {cv.photo ? 'Change Photo' : 'Upload Photo'}
                    </Button>
                  </div>
                  
                  {cv.photo && (
                    <>
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={() => setShowPhotoEditor(true)}
                      >
                        <Crop className="size-4" />
                        Edit
                      </Button>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm"
                        onClick={() => set('photo', '')}
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
                    </>
                  )}
                </div>
                
                <p className="mt-1 text-xs text-muted-foreground">
                  Upload PNG, JPG, or WebP (max 400px) • Shape: {photoShape}
                </p>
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
                      event.target
                        .value,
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
                      event.target
                        .value,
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
                      event.target
                        .value,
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
                    event.target
                      .value,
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
                  placeholder="MS Office, Photoshop, Communication"
                  value={cv.skills}
                  onChange={(event) =>
                    set(
                      "skills",
                      event.target
                        .value,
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
                      event.target
                        .value,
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

        {/* STEP 2 */}

        <div className="rounded-2xl border border-border bg-card">
          <button
            type="button"
            onClick={() =>
              setShowTemplates(
                (value) =>
                  !value,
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
                  ? "Choose from 25 professionally designed CV layouts."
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

        {/* ACTIONS */}

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="secondary"
            type="button"
            onClick={() =>
              setPreview(
                (value) =>
                  !value,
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

        {/* CUSTOMIZATION */}

        <div className="rounded-2xl border border-border bg-card">
          <button
            type="button"
            onClick={() =>
              setShowCustomization(
                (value) =>
                  !value,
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

      {/* PHOTO EDITOR MODAL */}
      {showPhotoEditor && cv.photo && (
        <PhotoEditor
          photo={cv.photo}
          onSave={(edited) => {
            set('photo', edited);
            setShowPhotoEditor(false);
          }}
          onCancel={() => setShowPhotoEditor(false)}
        />
      )}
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
  const templates =
    useMemo(
      () =>
        professionalTemplates,
      [],
    );

  return (
    <div>
      <div className="mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-bold">
              25 Professional CV Templates
            </h3>

            <p className="text-xs text-muted-foreground">
              Each template uses a different
              professional layout and visual style.
            </p>
          </div>

          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Selected:{" "}
            {getTemplateLabel(
              selectedTemplate,
            )}
          </span>
        </div>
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
                    variant={
                      index
                    }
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

                <div className="p-2">
                  <p className="text-xs font-bold">
                    {template.label}
                  </p>

                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    Shape: {template.photoShape} • {template.photoPosition}
                  </p>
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

  return (
    found?.label ??
    "Professional Classic"
  );
}

/* =========================================================
   25 DISTINCT MINI DESIGNS
========================================================= */

const miniAccents = [
  "#263E5E",
  "#1F2940",
  "#185287",
  "#0C7A94",
  "#2D586C",
  "#6A415B",
  "#3A3A3A",
  "#2B5276",
  "#204D69",
  "#087B78",
  "#303740",
  "#214666",
  "#2D5B79",
  "#44475E",
  "#286A88",
  "#16878E",
  "#8B4359",
  "#663E7E",
  "#2A4C67",
  "#1D5C64",
  "#3E4954",
  "#19466F",
  "#34383F",
  "#6F522A",
  "#1C4F6C",
];

function MiniCvTemplate({
  variant,
  cv,
  template,
}: {
  variant: number;
  cv: CvData;
  template: CvProfessionalTemplate;
}) {
  const accent =
    miniAccents[
      variant %
        miniAccents.length
    ];

  const name =
    cv.name ||
    "YOUR NAME";

  const title =
    cv.title ||
    "Professional";

  const initials =
    name
      .split(/\s+/)
      .map(
        (part) =>
          part[0],
      )
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const photoShape = professionalTemplates.find(t => t.id === template)?.photoShape || 'circle';

  const lines = (
    count = 4,
  ) => (
    <div className="space-y-1">
      {Array.from({
        length: count,
      }).map(
        (_, i) => (
          <div
            key={i}
            className={`h-[2.5px] rounded ${
              i ===
              count - 1
                ? "w-2/3"
                : i % 2
                  ? "w-11/12"
                  : "w-full"
            } bg-slate-200`}
          />
        ),
      )}
    </div>
  );

  const heading = (
    text = "SECTION",
  ) => (
    <div
      className="mb-1 mt-2 text-[5px] font-black uppercase tracking-wider"
      style={{
        color: accent,
      }}
    >
      {text}
    </div>
  );

  /* 1 Classic */
  if (
    template ===
    "professional-classic"
  ) {
    return (
      <div className="h-full bg-white p-3 text-[5px]">
        <div className="border-b pb-2">
          <div
            className="text-[10px] font-black"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div className="mt-0.5 text-[5px] text-slate-400">
            {title}
          </div>
          <div
            className="mt-2 h-[2px]"
            style={{
              backgroundColor:
                accent,
            }}
          />
        </div>
        {heading("Profile")}
        {lines(3)}
        {heading("Experience")}
        {lines(4)}
        {heading("Education")}
        {lines(3)}
        {heading("Skills")}
        {lines(2)}
      </div>
    );
  }

  /* 2 Executive */
  if (
    template ===
    "executive"
  ) {
    return (
      <div className="h-full bg-white text-[5px]">
        <div
          className="p-3 text-white"
          style={{
            backgroundColor:
              accent,
          }}
        >
          <div className="text-[10px] font-black">
            {name}
          </div>
          <div className="mt-1 opacity-80">
            {title}
          </div>
          <div className="mt-3 h-[2px] w-2/3 rounded bg-white/40" />
        </div>
        <div className="p-3">
          {heading("Executive Profile")}
          {lines(3)}
          {heading("Career")}
          {lines(5)}
          {heading("Education")}
          {lines(3)}
        </div>
      </div>
    );
  }

  /* 3 Corporate */
  if (
    template ===
    "corporate"
  ) {
    return (
      <div className="relative h-full bg-white p-3 pl-4 text-[5px]">
        <div
          className="absolute left-0 top-0 h-full w-[4px]"
          style={{
            backgroundColor:
              accent,
          }}
        />
        <div className="border-b pb-2">
          <div className="text-[9px] font-black">
            {name}
          </div>
          <div className="text-slate-400">
            {title}
          </div>
        </div>
        {heading("Professional Summary")}
        {lines(3)}
        {heading("Employment")}
        {lines(5)}
        {heading("Education")}
        {lines(3)}
      </div>
    );
  }

  /* 4 Modern Business */
  if (
    template ===
    "modern-business"
  ) {
    return (
      <div className="h-full bg-white p-3 text-[5px]">
        <div className="flex items-end justify-between border-b pb-2">
          <div>
            <div
              className="text-[10px] font-black"
              style={{
                color: accent,
              }}
            >
              {name}
            </div>
            <div className="text-slate-400">
              {title}
            </div>
          </div>
          <div
            className="size-5 rounded"
            style={{
              backgroundColor:
                accent,
            }}
          />
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div>
            {heading("Experience")}
            {lines(6)}
          </div>
          <div>
            {heading("Skills")}
            {lines(4)}
            {heading("Education")}
            {lines(4)}
          </div>
        </div>
      </div>
    );
  }

  /* 5 Clean */
  if (
    template ===
    "clean-professional"
  ) {
    return (
      <div className="h-full bg-white p-4 text-[5px]">
        <div className="text-center">
          <div className="text-[10px] font-black">
            {name}
          </div>
          <div className="text-slate-400">
            {title}
          </div>
          <div
            className="mx-auto mt-2 h-[1px] w-1/3"
            style={{
              backgroundColor:
                accent,
            }}
          />
        </div>
        {heading("About")}
        {lines(3)}
        {heading("Experience")}
        {lines(5)}
        {heading("Education")}
        {lines(3)}
        {heading("Skills")}
        {lines(2)}
      </div>
    );
  }

  /* 6 Elegant */
  if (
    template ===
    "elegant"
  ) {
    return (
      <div className="h-full bg-[#fffdfd] p-4 text-[5px]">
        <div className="border-y py-2 text-center">
          <div
            className="text-[11px] font-light"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div className="mt-1 tracking-widest text-slate-400">
            {title}
          </div>
        </div>
        {heading("Profile")}
        {lines(3)}
        {heading("Professional Experience")}
        {lines(5)}
        {heading("Education")}
        {lines(3)}
      </div>
    );
  }

  /* 7 Minimal */
  if (
    template ===
    "minimal-professional"
  ) {
    return (
      <div className="h-full bg-white p-4 text-[5px]">
        <div className="mb-5">
          <div className="text-[11px] font-black">
            {name}
          </div>
          <div className="text-slate-400">
            {title}
          </div>
        </div>
        {heading("Experience")}
        {lines(6)}
        {heading("Education")}
        {lines(4)}
        {heading("Skills")}
        {lines(2)}
      </div>
    );
  }

  /* 8 Two Column */
  if (
    template ===
    "two-column"
  ) {
    return (
      <div className="flex h-full bg-white text-[5px]">
        <div
          className="w-[35%] p-2 text-white"
          style={{
            backgroundColor:
              accent,
          }}
        >
          <div className={`mx-auto mb-2 flex size-8 items-center justify-center bg-white/15 text-[7px] font-bold ${
            photoShape === 'circle' ? 'rounded-full' : 
            photoShape === 'rounded' ? 'rounded-lg' : 
            ''
          }`}>
            {initials}
          </div>
          <div className="mb-2 text-[5px] font-bold">
            CONTACT
          </div>
          <div className="space-y-1 opacity-80">
            <div>Phone</div>
            <div>Email</div>
            <div>Location</div>
          </div>
          <div className="mb-1 mt-4 font-bold">
            SKILLS
          </div>
          <div className="space-y-1 opacity-80">
            <div>Skill</div>
            <div>Skill</div>
            <div>Skill</div>
          </div>
        </div>
        <div className="flex-1 p-3">
          <div className="text-[9px] font-black">
            {name}
          </div>
          <div className="text-slate-400">
            {title}
          </div>
          {heading("Experience")}
          {lines(6)}
          {heading("Education")}
          {lines(4)}
        </div>
      </div>
    );
  }

  /* 9 Sidebar */
  if (
    template ===
    "sidebar"
  ) {
    return (
      <div className="flex h-full bg-white text-[5px]">
        <div
          className="w-[31%] p-2 text-white"
          style={{
            backgroundColor:
              accent,
          }}
        >
          <div className={`text-[7px] font-black ${
            photoShape === 'circle' ? 'rounded-full' : 
            photoShape === 'rounded' ? 'rounded-lg' : ''
          }`}>
            {initials}
          </div>
          <div className="mt-3 font-bold">
            CONTACT
          </div>
          {lines(4)}
          <div className="mt-3 font-bold">
            SKILLS
          </div>
          {lines(5)}
        </div>
        <div className="flex-1 p-3">
          <div className="text-[10px] font-black">
            {name}
          </div>
          <div className="text-slate-400">
            {title}
          </div>
          {heading("Profile")}
          {lines(3)}
          {heading("Experience")}
          {lines(6)}
          {heading("Education")}
          {lines(3)}
        </div>
      </div>
    );
  }

  /* 10 Modern Sidebar */
  if (
    template ===
    "modern-sidebar"
  ) {
    return (
      <div className="flex h-full bg-white text-[5px]">
        <div
          className="w-[28%] p-2 text-white"
          style={{
            backgroundColor:
              accent,
          }}
        >
          <div className={`mb-3 flex size-9 items-center justify-center bg-white/15 text-[7px] font-bold ${
            photoShape === 'circle' ? 'rounded-full' : 
            photoShape === 'rounded' ? 'rounded-lg' : 
            ''
          }`}>
            {initials}
          </div>
          <div className="mb-1 text-[5px] font-black">
            CONTACT
          </div>
          {lines(4)}
          <div className="mb-1 mt-4 text-[5px] font-black">
            LANGUAGES
          </div>
          {lines(3)}
        </div>
        <div className="flex-1 p-3">
          <div
            className="text-[10px] font-black"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div className="text-slate-400">
            {title}
          </div>
          {heading("Experience")}
          {lines(6)}
          {heading("Education")}
          {lines(4)}
        </div>
      </div>
    );
  }

  /* 11 ATS Friendly */
  if (
    template ===
    "ats-friendly"
  ) {
    return (
      <div className="h-full bg-white p-3 text-[5px]">
        <div className="border-b-2 border-black pb-2">
          <div className="text-[10px] font-black">
            {name}
          </div>
          <div>{title}</div>
          <div className="mt-1 text-slate-500">
            Phone | Email | Location
          </div>
        </div>
        {heading("Summary")}
        {lines(3)}
        {heading("Experience")}
        {lines(6)}
        {heading("Education")}
        {lines(4)}
        {heading("Skills")}
        {lines(3)}
      </div>
    );
  }

  /* 12 ATS Professional */
  if (
    template ===
    "ats-professional"
  ) {
    return (
      <div className="h-full bg-white p-4 text-[5px]">
        <div
          className="border-b pb-2"
          style={{
            borderColor:
              accent,
          }}
        >
          <div
            className="text-[10px] font-black"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div>{title}</div>
        </div>
        <div className="mt-3 grid grid-cols-[1fr_2fr] gap-3">
          <div>
            {heading("Skills")}
            {lines(5)}
            {heading("Education")}
            {lines(4)}
          </div>
          <div>
            {heading("Summary")}
            {lines(3)}
            {heading("Experience")}
            {lines(7)}
          </div>
        </div>
      </div>
    );
  }

  /* 13 Timeline */
  if (
    template ===
    "timeline"
  ) {
    return (
      <div className="h-full bg-white p-3 text-[5px]">
        <div className="border-b pb-2">
          <div
            className="text-[10px] font-black"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div>{title}</div>
        </div>
        {heading("Career Timeline")}
        <div className="relative ml-3 border-l-2 pl-3">
          {[1, 2, 3].map(
            (item) => (
              <div
                key={item}
                className="relative mb-3"
              >
                <div
                  className="absolute -left-[17px] top-0 size-2 rounded-full"
                  style={{
                    backgroundColor:
                      accent,
                  }}
                />
                <div className="font-bold">
                  Experience
                </div>
                {lines(2)}
              </div>
            ),
          )}
        </div>
        {heading("Education")}
        {lines(3)}
      </div>
    );
  }

  /* 14 Academic */
  if (
    template ===
    "academic"
  ) {
    return (
      <div className="h-full bg-white p-4 text-[5px]">
        <div className="text-center">
          <div className="text-[10px] font-black">
            {name}
          </div>
          <div>{title}</div>
          <div className="mt-2 text-slate-400">
            Academic CV
          </div>
        </div>
        {heading("Education")}
        {lines(5)}
        {heading("Research / Experience")}
        {lines(6)}
        {heading("Skills & Languages")}
        {lines(4)}
      </div>
    );
  }

  /* 15 Student */
  if (
    template ===
    "student"
  ) {
    return (
      <div className="h-full bg-white p-3 text-[5px]">
        <div
          className="rounded-lg p-3 text-white"
          style={{
            backgroundColor:
              accent,
          }}
        >
          <div className="text-[10px] font-black">
            {name}
          </div>
          <div className="mt-1">
            {title}
          </div>
        </div>
        {heading("Education")}
        {lines(5)}
        {heading("Projects")}
        {lines(5)}
        {heading("Skills")}
        {lines(3)}
        {heading("Languages")}
        {lines(2)}
      </div>
    );
  }

  /* 16 Fresh Graduate */
  if (
    template ===
    "fresh-graduate"
  ) {
    return (
      <div className="h-full bg-white p-3 text-[5px]">
        <div className="flex items-center gap-2 border-b pb-3">
          <div
            className={`flex size-9 items-center justify-center text-white ${
              photoShape === 'circle' ? 'rounded-full' : 
              photoShape === 'rounded' ? 'rounded-lg' : 
              ''
            }`}
            style={{
              backgroundColor:
                accent,
            }}
          >
            {initials}
          </div>
          <div>
            <div className="text-[9px] font-black">
              {name}
            </div>
            <div className="text-slate-400">
              {title}
            </div>
          </div>
        </div>
        {heading("Profile")}
        {lines(3)}
        {heading("Education")}
        {lines(4)}
        {heading("Projects & Skills")}
        {lines(6)}
      </div>
    );
  }

  /* 17 Creative */
  if (
    template ===
    "creative"
  ) {
    return (
      <div className="relative h-full overflow-hidden bg-white p-4 text-[5px]">
        <div
          className="absolute -right-7 -top-7 size-20 rounded-full opacity-20"
          style={{
            backgroundColor:
              accent,
          }}
        />
        <div
          className="absolute right-4 top-7 size-4 rounded-full"
          style={{
            backgroundColor:
              accent,
          }}
        />
        <div className="relative">
          <div
            className="text-[11px] font-black"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div>{title}</div>
        </div>
        {heading("About Me")}
        {lines(3)}
        {heading("Experience")}
        {lines(5)}
        {heading("Skills")}
        {lines(4)}
      </div>
    );
  }

  /* 18 Designer */
  if (
    template ===
    "designer"
  ) {
    return (
      <div className="relative h-full overflow-hidden bg-white p-3 pr-8 text-[5px]">
        <div
          className="absolute right-0 top-0 h-full w-5"
          style={{
            backgroundColor:
              accent,
          }}
        />
        <div className="text-[11px] font-black">
          {name}
        </div>
        <div
          className="mt-1 font-bold"
          style={{
            color: accent,
          }}
        >
          {title}
        </div>
        <div
          className="my-3 h-1 w-1/2"
          style={{
            backgroundColor:
              accent,
          }}
        />
        {heading("Selected Work")}
        {lines(6)}
        {heading("Skills")}
        {lines(4)}
        {heading("Education")}
        {lines(3)}
      </div>
    );
  }

  /* 19 Photo Professional */
  if (
    template ===
    "photo-professional"
  ) {
    return (
      <div className="h-full bg-white p-3 text-[5px]">
        <div className="flex items-center gap-3 border-b pb-3">
          <div className={`size-12 shrink-0 overflow-hidden border-2 ${
            photoShape === 'circle' ? 'rounded-full' : 
            photoShape === 'rounded' ? 'rounded-xl' : 
            ''
          }`} style={{ borderColor: accent }}>
            {cv.photo ? (
              <img src={cv.photo} alt="Profile" className="size-full object-cover" />
            ) : (
              <div className={`flex size-full items-center justify-center text-[5px] font-bold ${
                photoShape === 'circle' ? 'rounded-full' : 
                photoShape === 'rounded' ? 'rounded-xl' : 
                ''
              }`} style={{ color: accent, backgroundColor: `${accent}20` }}>
                PHOTO
              </div>
            )}
          </div>
          <div>
            <div className="text-[10px] font-black">{name}</div>
            <div className="text-slate-400">{title}</div>
          </div>
        </div>
        {heading("Profile")}
        {lines(3)}
        {heading("Experience")}
        {lines(5)}
        {heading("Education")}
        {lines(3)}
      </div>
    );
  }

  /* 20 International */
  if (
    template ===
    "international"
  ) {
    return (
      <div className="h-full bg-white p-3 text-[5px]">
        <div
          className="rounded-md p-3"
          style={{
            backgroundColor:
              `${accent}18`,
          }}
        >
          <div
            className="text-[10px] font-black"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div>{title}</div>
          <div className="mt-2 text-slate-500">
            Phone • Email • Location
          </div>
        </div>
        {heading("Professional Profile")}
        {lines(3)}
        {heading("Employment History")}
        {lines(6)}
        {heading("Education & Languages")}
        {lines(4)}
      </div>
    );
  }

  /* 21 Compact */
  if (
    template ===
    "compact"
  ) {
    return (
      <div className="h-full bg-white p-2.5 text-[4.5px]">
        <div className="border-b pb-1.5">
          <div className="text-[9px] font-black">
            {name}
          </div>
          <div>{title}</div>
        </div>
        <div className="grid grid-cols-[1.8fr_1fr] gap-2">
          <div>
            {heading("Experience")}
            {lines(9)}
            {heading("Education")}
            {lines(4)}
          </div>
          <div>
            {heading("Skills")}
            {lines(6)}
            {heading("Languages")}
            {lines(3)}
          </div>
        </div>
      </div>
    );
  }

  /* 22 Bold Header */
  if (
    template ===
    "bold-header"
  ) {
    return (
      <div className="h-full bg-white text-[5px]">
        <div
          className="p-4 text-white"
          style={{
            backgroundColor:
              accent,
          }}
        >
          <div className="text-[12px] font-black">
            {name}
          </div>
          <div className="mt-1">
            {title}
          </div>
        </div>
        <div className="p-3">
          {heading("Summary")}
          {lines(3)}
          {heading("Experience")}
          {lines(6)}
          {heading("Education")}
          {lines(3)}
        </div>
      </div>
    );
  }

  /* 23 Formal */
  if (
    template ===
    "formal"
  ) {
    return (
      <div className="m-1 h-[calc(100%-8px)] border bg-white p-3 text-[5px]">
        <div className="border-b pb-2 text-center">
          <div
            className="text-[10px] font-black"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div>{title}</div>
        </div>
        {heading("Career Summary")}
        {lines(3)}
        {heading("Professional Experience")}
        {lines(6)}
        {heading("Education")}
        {lines(4)}
      </div>
    );
  }

  /* 24 Premium */
  if (
    template ===
    "premium"
  ) {
    return (
      <div className="h-full bg-[#fffdf8] p-4 text-[5px]">
        <div
          className="mb-2 h-[2px]"
          style={{
            backgroundColor:
              accent,
          }}
        />
        <div className="text-center">
          <div
            className="text-[11px] font-black"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div className="tracking-widest text-slate-400">
            {title}
          </div>
        </div>
        <div
          className="mx-auto my-3 h-[1px] w-1/3"
          style={{
            backgroundColor:
              accent,
          }}
        />
        {heading("Profile")}
        {lines(3)}
        {heading("Career")}
        {lines(6)}
        {heading("Education")}
        {lines(3)}
      </div>
    );
  }

  /* 25 Modern Executive */
  return (
    <div className="h-full bg-white p-3 text-[5px]">
      <div className="flex items-center justify-between border-b pb-3">
        <div>
          <div
            className="text-[10px] font-black"
            style={{
              color: accent,
            }}
          >
            {name}
          </div>
          <div>{title}</div>
        </div>

        <div className="flex gap-1">
          <div
            className="size-5 rounded"
            style={{
              backgroundColor:
                accent,
            }}
          />
          <div
            className="size-5 rounded border"
            style={{
              borderColor:
                accent,
            }}
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-[1fr_1.7fr] gap-3">
        <div>
          {heading("Skills")}
          {lines(5)}
          {heading("Languages")}
          {lines(3)}
        </div>

        <div>
          {heading("Executive Profile")}
          {lines(3)}
          {heading("Experience")}
          {lines(6)}
          {heading("Education")}
          {lines(3)}
        </div>
      </div>
    </div>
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
    <div className="space-y-5">
      {/* AUTO-ADJUST TOGGLE */}
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <Label className="font-semibold flex items-center gap-2">
              <FileText className="size-4" />
              Auto-Adjust Content
            </Label>
            <p className="text-xs text-muted-foreground">
              Automatically adjust font sizes to fit all content on A4 page
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={customization.autoAdjust ? "default" : "outline"}
              onClick={() => onChange("autoAdjust", true)}
            >
              <Check className="size-3 mr-1" />
              On
            </Button>
            <Button
              type="button"
              size="sm"
              variant={!customization.autoAdjust ? "default" : "outline"}
              onClick={() => onChange("autoAdjust", false)}
            >
              <X className="size-3 mr-1" />
              Off
            </Button>
          </div>
        </div>
      </div>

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
          ).map(
            (align) => (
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
                  .charAt(
                    0,
                  )
                  .toUpperCase() +
                  align.slice(
                    1,
                  )}
              </Button>
            ),
          )}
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
                    event.target
                      .value,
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
                    event.target
                      .value,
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
                    event.target
                      .value,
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
                      event.target
                        .value,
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
                      event.target
                        .value,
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
            event.target
              .value,
          )
        }
        className="mt-1 h-10 cursor-pointer p-1"
      />
    </div>
  );
}

/* =========================================================
   LIVE PREVIEW
========================================================= */

function CvPreview({
  cv,
}: {
  cv: CvData;
}) {
  const customization =
    getCustomization(cv);

  const accentMap: Record<
    string,
    string
  > = {
    "professional-classic":
      "#263E5E",
    executive:
      "#1F2940",
    corporate:
      "#185287",
    "modern-business":
      "#0C7A94",
    "clean-professional":
      "#2D586C",
    elegant:
      "#6A415B",
    "minimal-professional":
      "#3A3A3A",
    "two-column":
      "#2B5276",
    sidebar:
      "#204D69",
    "modern-sidebar":
      "#087B78",
    "ats-friendly":
      "#303740",
    "ats-professional":
      "#214666",
    timeline:
      "#2D5B79",
    academic:
      "#44475E",
    student:
      "#286A88",
    "fresh-graduate":
      "#16878E",
    creative:
      "#8B4359",
    designer:
      "#663E7E",
    "photo-professional":
      "#2A4C67",
    international:
      "#1D5C64",
    compact:
      "#3E4954",
    "bold-header":
      "#19466F",
    formal:
      "#34383F",
    premium:
      "#6F522A",
    "modern-executive":
      "#1C4F6C",
  };

  const accent =
    accentMap[
      cv.template
    ] ??
    "#263E5E";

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
      "executive";

  const getPhotoShape = (templateId: string): 'circle' | 'square' | 'rounded' => {
    const template = professionalTemplates.find(t => t.id === templateId);
    return template?.photoShape || 'circle';
  };

  const photoShape = getPhotoShape(cv.template as string);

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

  const photoContainerClass = 
    photoShape === 'circle' ? 'rounded-full' :
    photoShape === 'rounded' ? 'rounded-xl' :
    '';

  const a4Style = {
    width: '794px',
    minHeight: '1123px',
    maxHeight: '1123px',
    margin: '0 auto',
    overflow: 'hidden',
    backgroundColor: rgbToHex(customization.pageColor),
    color: rgbToHex(customization.textColor),
    transform: customization.positionMode === "manual"
      ? `translate(${customization.offsetX}px, ${customization.offsetY}px)`
      : undefined,
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    position: 'relative' as const,
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-muted p-4 shadow-lg">
      <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <FileText className="size-4" />
          <span>A4 Page Preview</span>
          {customization.autoAdjust && (
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] text-green-700">
              Auto-Adjust ON
            </span>
          )}
        </div>
        <span>{cv.name || 'Your CV'}</span>
      </div>

      <div
        style={a4Style}
        className={`overflow-hidden ${alignClass}`}
      >
        {isSidebar ? (
          <div className="flex min-h-[1123px]">
            <div
              className="w-[30%] p-5 text-white"
              style={{
                backgroundColor:
                  accent,
              }}
            >
              <div className={`mb-5 size-14 overflow-hidden border-2 border-white/30 ${photoContainerClass}`}>
                {cv.photo ? (
                  <img src={cv.photo} alt="Profile" className="size-full object-cover" />
                ) : (
                  <div className={`flex size-full items-center justify-center bg-white/15 text-lg font-bold ${photoContainerClass}`}>
                    {getInitials(cv.name)}
                  </div>
                )}
              </div>

              <div className="space-y-2 text-[10px] opacity-90">
                {cv.phone && <p>{cv.phone}</p>}
                {cv.email && <p className="break-words">{cv.email}</p>}
                {cv.location && <p>{cv.location}</p>}
              </div>

              {list(cv.skills).length > 0 && (
                <>
                  <div className="mb-2 mt-6 text-xs font-bold uppercase tracking-widest">
                    Skills
                  </div>
                  {list(cv.skills).slice(0, 7).map((skill) => (
                    <div key={skill} className="mb-1 text-xs opacity-90">
                      • {skill}
                    </div>
                  ))}
                </>
              )}
            </div>

            <div className="flex-1 p-6">
              <PreviewHeader
                cv={cv}
                accent={accent}
                customization={customization}
                bold={false}
                photoShape={photoShape}
              />
              <PreviewContent
                cv={cv}
                customization={customization}
                accent={accent}
              />
            </div>
          </div>
        ) : (
          <div className="min-h-[1123px]">
            <PreviewHeader
              cv={cv}
              accent={accent}
              bold={isBold}
              customization={customization}
              photoShape={photoShape}
            />
            <div className="p-7">
              <PreviewContent
                cv={cv}
                customization={customization}
                accent={accent}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PreviewHeader({
  cv,
  accent,
  bold = false,
  customization,
  photoShape,
}: {
  cv: CvData;
  accent: string;
  bold?: boolean;
  customization: CvCustomization;
  photoShape: 'circle' | 'square' | 'rounded';
}) {
  const contact = [
    cv.phone,
    cv.email,
    cv.location,
    cv.website,
  ]
    .filter(Boolean)
    .join("  |  ");

  const photoContainerClass = 
    photoShape === 'circle' ? 'rounded-full' :
    photoShape === 'rounded' ? 'rounded-xl' :
    '';

  if (bold) {
    return (
      <div
        className="p-7 text-white"
        style={{
          backgroundColor:
            accent,
        }}
      >
        {cv.photo && (
          <div className="mb-4 flex justify-center">
            <img 
              src={cv.photo} 
              alt="Profile" 
              className={`size-20 object-cover border-2 border-white/30 ${photoContainerClass}`}
            />
          </div>
        )}
        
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

        {contact && (
          <p className="mt-3 break-words text-[10px] opacity-80">
            {contact}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className="p-7"
      style={{
        borderBottom:
          `3px solid ${accent}`,
      }}
    >
      {cv.photo && (
        <div className="mb-4 flex justify-center">
          <img 
            src={cv.photo} 
            alt="Profile" 
            className={`size-20 object-cover border-2 border-primary ${photoContainerClass}`}
          />
        </div>
      )}
      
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

      {contact && (
        <p className="mt-3 break-words text-[10px] opacity-70">
          {contact}
        </p>
      )}
    </div>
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
      .map(
        (item) =>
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

      {list(
        cv.skills,
      ).length >
        0 && (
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
      ).length >
        0 && (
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
                .filter(
                  Boolean,
                )
                .join(
                  " · ",
                )}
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
