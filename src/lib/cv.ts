import { jsPDF } from "jspdf";

export type CvEntry = {
  id: string;
  a: string;
  b: string;
  c: string;
  d: string;
};

export type CvProfessionalTemplate =
  | "professional-classic"
  | "executive"
  | "corporate"
  | "modern-business"
  | "clean-professional"
  | "elegant"
  | "minimal-professional"
  | "two-column"
  | "sidebar"
  | "modern-sidebar"
  | "ats-friendly"
  | "ats-professional"
  | "timeline"
  | "academic"
  | "student"
  | "fresh-graduate"
  | "creative"
  | "designer"
  | "photo-professional"
  | "international"
  | "compact"
  | "bold-header"
  | "formal"
  | "premium"
  | "modern-executive";

export type CvTemplate =
  | "classic"
  | "modern"
  | "minimal"
  | CvProfessionalTemplate;

export type CvTextAlign = "left" | "center" | "right";
export type CvPositionMode = "auto" | "manual";

export type CvCustomization = {
  pageColor: [number, number, number];
  textColor: [number, number, number];
  headingColor: [number, number, number];

  nameSize: number;
  headingSize: number;
  bodySize: number;

  textAlign: CvTextAlign;
  positionMode: CvPositionMode;

  offsetX: number;
  offsetY: number;
};

export const defaultCvCustomization: CvCustomization = {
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

export const professionalTemplates: {
  id: CvProfessionalTemplate;
  label: string;
}[] = [
  { id: "professional-classic", label: "Professional Classic" },
  { id: "executive", label: "Executive" },
  { id: "corporate", label: "Corporate" },
  { id: "modern-business", label: "Modern Business" },
  { id: "clean-professional", label: "Clean Professional" },
  { id: "elegant", label: "Elegant" },
  { id: "minimal-professional", label: "Minimal Professional" },
  { id: "two-column", label: "Two Column" },
  { id: "sidebar", label: "Sidebar" },
  { id: "modern-sidebar", label: "Modern Sidebar" },
  { id: "ats-friendly", label: "ATS Friendly" },
  { id: "ats-professional", label: "ATS Professional" },
  { id: "timeline", label: "Timeline" },
  { id: "academic", label: "Academic" },
  { id: "student", label: "Student" },
  { id: "fresh-graduate", label: "Fresh Graduate" },
  { id: "creative", label: "Creative" },
  { id: "designer", label: "Designer" },
  { id: "photo-professional", label: "Photo Professional" },
  { id: "international", label: "International" },
  { id: "compact", label: "Compact" },
  { id: "bold-header", label: "Bold Header" },
  { id: "formal", label: "Formal" },
  { id: "premium", label: "Premium" },
  { id: "modern-executive", label: "Modern Executive" },
];

export type CvData = {
  template: CvTemplate;

  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;

  summary: string;

  education: CvEntry[];
  experience: CvEntry[];

  skills: string;
  languages: string;

  references: CvEntry[];

  customization?: CvCustomization;
};

export const newEntry = (): CvEntry => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  a: "",
  b: "",
  c: "",
  d: "",
});

export const emptyCv = (): CvData => ({
  template: "modern",

  name: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  website: "",

  summary: "",

  education: [newEntry()],
  experience: [newEntry()],

  skills: "",
  languages: "",

  references: [newEntry()],

  customization: {
    ...defaultCvCustomization,
  },
});

const accents: Record<CvTemplate, [number, number, number]> = {
  classic: [40, 60, 90],
  modern: [21, 128, 96],
  minimal: [55, 55, 55],

  "professional-classic": [40, 60, 90],
  executive: [35, 45, 65],
  corporate: [30, 70, 110],
  "modern-business": [20, 110, 140],
  "clean-professional": [45, 80, 100],
  elegant: [90, 65, 85],
  "minimal-professional": [55, 55, 55],
  "two-column": [40, 70, 100],
  sidebar: [35, 75, 95],
  "modern-sidebar": [20, 120, 120],
  "ats-friendly": [45, 55, 65],
  "ats-professional": [35, 65, 90],
  timeline: [50, 75, 95],
  academic: [60, 65, 80],
  student: [45, 95, 120],
  "fresh-graduate": [30, 115, 130],
  creative: [120, 70, 80],
  designer: [100, 65, 110],
  "photo-professional": [45, 75, 100],
  international: [35, 80, 95],
  compact: [55, 65, 75],
  "bold-header": [25, 65, 100],
  formal: [45, 50, 60],
  premium: [75, 65, 45],
  "modern-executive": [30, 75, 105],
};

const getCustomization = (cv: CvData): CvCustomization => ({
  ...defaultCvCustomization,
  ...(cv.customization ?? {}),
});

const rgb = (value: [number, number, number]) => value;

export function cvToPdfBlob(cv: CvData): Blob {
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
  });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  const customization = getCustomization(cv);

  const margin = 48;
  const maxW = pageW - margin * 2;

  const accent = accents[cv.template] ?? accents.modern;

  let y = margin;

  const applyPageBackground = () => {
    const [r, g, b] = rgb(customization.pageColor);

    doc.setFillColor(r, g, b);
    doc.rect(0, 0, pageW, pageH, "F");
  };

  applyPageBackground();

  const ensure = (needed: number) => {
    if (y + needed > pageH - margin) {
      doc.addPage();
      applyPageBackground();
      y = margin;
    }
  };

  const getX = () => {
    if (customization.positionMode === "manual") {
      return margin + customization.offsetX;
    }

    return margin;
  };

  const text = (
    value: string,
    options: {
      size?: number;
      style?: "normal" | "bold" | "italic";
      color?: [number, number, number];
      gap?: number;
    } = {},
  ) => {
    if (!value) return;

    const size = options.size ?? customization.bodySize;
    const style = options.style ?? "normal";
    const color = options.color ?? customization.textColor;
    const gap = options.gap ?? 4;

    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(value, maxW) as string[];

    for (const line of lines) {
      ensure(size + 5);

      const x = getX();

      if (customization.textAlign === "center") {
        doc.text(line, pageW / 2, y + customization.offsetY, {
          align: "center",
        });
      } else if (customization.textAlign === "right") {
        doc.text(
          line,
          pageW - margin + customization.offsetX,
          y + customization.offsetY,
          { align: "right" },
        );
      } else {
        doc.text(line, x, y + customization.offsetY);
      }

      y += size + 3;
    }

    y += gap;
  };

  const heading = (label: string) => {
    if (!label) return;

    ensure(36);

    y += 6;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(customization.headingSize);

    const color = customization.headingColor;

    doc.setTextColor(color[0], color[1], color[2]);

    const headingY = y + customization.offsetY;

    if (customization.textAlign === "center") {
      doc.text(label.toUpperCase(), pageW / 2, headingY, {
        align: "center",
      });
    } else if (customization.textAlign === "right") {
      doc.text(
        label.toUpperCase(),
        pageW - margin + customization.offsetX,
        headingY,
        { align: "right" },
      );
    } else {
      doc.text(
        label.toUpperCase(),
        margin + customization.offsetX,
        headingY,
      );
    }

    y += 7;

    doc.setDrawColor(color[0], color[1], color[2]);

    doc.setLineWidth(
      cv.template === "minimal" ||
        cv.template === "minimal-professional"
        ? 0.4
        : 1,
    );

    doc.line(
      margin + customization.offsetX,
      y + customization.offsetY,
      pageW - margin + customization.offsetX,
      y + customization.offsetY,
    );

    y += 14;
  };

  const drawHeader = () => {
    const headerAlign = customization.textAlign;

    if (
      cv.template === "modern" ||
      cv.template === "professional-classic" ||
      cv.template === "executive" ||
      cv.template === "corporate" ||
      cv.template === "modern-business" ||
      cv.template === "modern-executive"
    ) {
      doc.setFillColor(accent[0], accent[1], accent[2]);

      doc.rect(0, 0, pageW, 96, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(customization.nameSize);

      const name = cv.name || "Your Name";

      if (headerAlign === "center") {
        doc.text(name, pageW / 2, 48, {
          align: "center",
        });
      } else if (headerAlign === "right") {
        doc.text(name, pageW - margin, 48, {
          align: "right",
        });
      } else {
        doc.text(name, margin + customization.offsetX, 48);
      }

      if (cv.title) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);

        if (headerAlign === "center") {
          doc.text(cv.title, pageW / 2, 68, {
            align: "center",
          });
        } else if (headerAlign === "right") {
          doc.text(cv.title, pageW - margin, 68, {
            align: "right",
          });
        } else {
          doc.text(
            cv.title,
            margin + customization.offsetX,
            68,
          );
        }
      }

      const contact = [
        cv.phone,
        cv.email,
        cv.location,
        cv.website,
      ]
        .filter(Boolean)
        .join("  |  ");

      if (contact) {
        doc.setFontSize(9);

        if (headerAlign === "center") {
          doc.text(contact, pageW / 2, 85, {
            align: "center",
          });
        } else if (headerAlign === "right") {
          doc.text(contact, pageW - margin, 85, {
            align: "right",
          });
        } else {
          doc.text(
            contact,
            margin + customization.offsetX,
            85,
          );
        }
      }

      y = 128;
      return;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(
      cv.template === "classic"
        ? 22
        : customization.nameSize,
    );

    doc.setTextColor(
      accent[0],
      accent[1],
      accent[2],
    );

    const name = cv.name || "Your Name";

    if (headerAlign === "center") {
      doc.text(name, pageW / 2, y, {
        align: "center",
      });
    } else if (headerAlign === "right") {
      doc.text(name, pageW - margin, y, {
        align: "right",
      });
    } else {
      doc.text(
        name,
        margin + customization.offsetX,
        y + customization.offsetY,
      );
    }

    y += 22;

    if (cv.title) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      doc.setTextColor(80, 80, 80);

      if (headerAlign === "center") {
        doc.text(cv.title, pageW / 2, y, {
          align: "center",
        });
      } else if (headerAlign === "right") {
        doc.text(cv.title, pageW - margin, y, {
          align: "right",
        });
      } else {
        doc.text(
          cv.title,
          margin + customization.offsetX,
          y + customization.offsetY,
        );
      }

      y += 16;
    }

    const contact = [
      cv.phone,
      cv.email,
      cv.location,
      cv.website,
    ]
      .filter(Boolean)
      .join("  |  ");

    if (contact) {
      doc.setFontSize(9);
      doc.setTextColor(90, 90, 90);

      const lines = doc.splitTextToSize(
        contact,
        maxW,
      ) as string[];

      for (const line of lines) {
        if (headerAlign === "center") {
          doc.text(line, pageW / 2, y, {
            align: "center",
          });
        } else if (headerAlign === "right") {
          doc.text(line, pageW - margin, y, {
            align: "right",
          });
        } else {
          doc.text(
            line,
            margin + customization.offsetX,
            y + customization.offsetY,
          );
        }

        y += 12;
      }
    }

    y += 6;

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(1);

    doc.line(
      margin + customization.offsetX,
      y,
      pageW - margin + customization.offsetX,
      y,
    );

    y += 16;
  };

  drawHeader();

  if (cv.summary.trim()) {
    heading("Profile Summary");

    text(cv.summary.trim(), {
      size: customization.bodySize,
    });
  }

  const entryBlock = (
    label: string,
    entries: CvEntry[],
  ) => {
    const filled = entries.filter(
      (entry) =>
        entry.a ||
        entry.b ||
        entry.c ||
        entry.d,
    );

    if (filled.length === 0) return;

    heading(label);

    for (const entry of filled) {
      if (entry.a) {
        text(entry.a, {
          size: customization.bodySize + 1,
          style: "bold",
          color: customization.textColor,
          gap: 0,
        });
      }

      const sub = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join(" · ");

      if (sub) {
        text(sub, {
          size: Math.max(
            8,
            customization.bodySize - 0.5,
          ),
          style: "italic",
          color: [95, 95, 95],
          gap: 1,
        });
      }

      if (entry.d) {
        text(entry.d, {
          size: customization.bodySize,
          gap: 6,
        });
      } else {
        y += 6;
      }
    }
  };

  entryBlock(
    "Experience",
    cv.experience,
  );

  entryBlock(
    "Education",
    cv.education,
  );

  const listBlock = (
    label: string,
    value: string,
  ) => {
    const items = value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (items.length === 0) return;

    heading(label);

    text(
      items.join("  •  "),
      {
        size: customization.bodySize,
      },
    );
  };

  listBlock("Skills", cv.skills);
  listBlock("Languages", cv.languages);

  const references = cv.references.filter(
    (entry) =>
      entry.a ||
      entry.b ||
      entry.c,
  );

  if (references.length > 0) {
    heading("References");

    for (const reference of references) {
      if (reference.a) {
        text(reference.a, {
          size:
            customization.bodySize + 0.5,
          style: "bold",
          gap: 0,
        });
      }

      const sub = [
        reference.b,
        reference.c,
      ]
        .filter(Boolean)
        .join(" · ");

      if (sub) {
        text(sub, {
          size: Math.max(
            8,
            customization.bodySize - 0.5,
          ),
          color: [95, 95, 95],
          gap: 6,
        });
      }
    }
  }

  return doc.output("blob");
}
