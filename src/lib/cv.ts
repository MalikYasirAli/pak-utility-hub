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

  // Optional for backward compatibility.
  // It will be used by the Professional template editor in the next steps.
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
  customization: { ...defaultCvCustomization },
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

export function cvToPdfBlob(cv: CvData): Blob {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  const customization = cv.customization ?? defaultCvCustomization;

  const margin = 48;
  const maxW = pageW - margin * 2;
  const accent = accents[cv.template] ?? accents.modern;

  let y = margin;

  const ensure = (needed: number) => {
    if (y + needed > pageH - margin) {
      doc.addPage();

      const pageColor = customization.pageColor;
      doc.setFillColor(pageColor[0], pageColor[1], pageColor[2]);
      doc.rect(0, 0, pageW, pageH, "F");

      y = margin;
    }
  };

  const text = (
    value: string,
    opts: {
      size?: number;
      style?: "normal" | "bold" | "italic";
      color?: [number, number, number];
      gap?: number;
    } = {},
  ) => {
    const {
      size = customization.bodySize,
      style = "normal",
      color = customization.textColor,
      gap = 4,
    } = opts;

    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(value, maxW) as string[];

    for (const line of lines) {
      ensure(size + 4);

      const align = customization.textAlign;

      if (align === "center") {
        doc.text(line, pageW / 2, y, { align: "center" });
      } else if (align === "right") {
        doc.text(line, pageW - margin, y, { align: "right" });
      } else {
        doc.text(line, margin, y);
      }

      y += size + 3;
    }

    y += gap;
  };

  const heading = (label: string) => {
    if (!label) return;

    ensure(34);

    y += 6;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(customization.headingSize);

    const headingColor =
      customization.headingColor ?? accent;

    doc.setTextColor(
      headingColor[0],
      headingColor[1],
      headingColor[2],
    );

    const align = customization.textAlign;

    if (align === "center") {
      doc.text(label.toUpperCase(), pageW / 2, y, {
        align: "center",
      });
    } else if (align === "right") {
      doc.text(label.toUpperCase(), pageW - margin, y, {
        align: "right",
      });
    } else {
      doc.text(label.toUpperCase(), margin, y);
    }

    y += 6;

    doc.setDrawColor(
      headingColor[0],
      headingColor[1],
      headingColor[2],
    );

    doc.setLineWidth(cv.template === "minimal" ? 0.4 : 1);

    doc.line(margin, y, pageW - margin, y);

    y += 14;
  };

  // Page background
  const pageColor = customization.pageColor;

  doc.setFillColor(
    pageColor[0],
    pageColor[1],
    pageColor[2],
  );

  doc.rect(0, 0, pageW, pageH, "F");

  // Header
  if (cv.template === "modern") {
    doc.setFillColor(accent[0], accent[1], accent[2]);
    doc.rect(0, 0, pageW, 96, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(customization.nameSize);

    const headerAlign = customization.textAlign;

    if (headerAlign === "center") {
      doc.text(cv.name || "Your Name", pageW / 2, 48, {
        align: "center",
      });
    } else if (headerAlign === "right") {
      doc.text(cv.name || "Your Name", pageW - margin, 48, {
        align: "right",
      });
    } else {
      doc.text(cv.name || "Your Name", margin, 48);
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    if (cv.title) {
      if (headerAlign === "center") {
        doc.text(cv.title, pageW / 2, 68, {
          align: "center",
        });
      } else if (headerAlign === "right") {
        doc.text(cv.title, pageW - margin, 68, {
          align: "right",
        });
      } else {
        doc.text(cv.title, margin, 68);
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

    doc.setFontSize(9);

    if (contact) {
      if (headerAlign === "center") {
        doc.text(contact, pageW / 2, 85, {
          align: "center",
        });
      } else if (headerAlign === "right") {
        doc.text(contact, pageW - margin, 85, {
          align: "right",
        });
      } else {
        doc.text(contact, margin, 85);
      }
    }

    y = 128;
  } else {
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

    const headerAlign = customization.textAlign;

    if (headerAlign === "center") {
      doc.text(cv.name || "Your Name", pageW / 2, y, {
        align: "center",
      });
    } else if (headerAlign === "right") {
      doc.text(cv.name || "Your Name", pageW - margin, y, {
        align: "right",
      });
    } else {
      doc.text(cv.name || "Your Name", margin, y);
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
        doc.text(cv.title, margin, y);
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
          doc.text(line, margin, y);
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
      margin,
      y,
      pageW - margin,
      y,
    );

    y += 16;
  }

  if (cv.summary.trim()) {
    heading("Profile Summary");
    text(cv.summary.trim(), {
      size: customization.bodySize,
    });
  }

  const entryBlock = (
    label: string,
    entries: CvEntry[],
    labels: {
      a: string;
      b: string;
      c: string;
    },
  ) => {
    const filled = entries.filter(
      (e) =>
        e.a ||
        e.b ||
        e.c ||
        e.d,
    );

    if (filled.length === 0) return;

    heading(label);

    for (const e of filled) {
      if (e.a) {
        text(e.a, {
          size: customization.bodySize + 1,
          style: "bold",
          gap: 0,
          color: customization.textColor,
        });
      }

      const sub = [
        e.b,
        e.c,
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

      if (e.d) {
        text(e.d, {
          size: customization.bodySize,
          gap: 6,
        });
      } else {
        y += 6;
      }
    }

    void labels;
  };

  entryBlock(
    "Experience",
    cv.experience,
    {
      a: "Role",
      b: "Company",
      c: "Period",
    },
  );

  entryBlock(
    "Education",
    cv.education,
    {
      a: "Degree",
      b: "Institute",
      c: "Year",
    },
  );

  const listBlock = (
    label: string,
    value: string,
  ) => {
    const items = value
      .split(",")
      .map((s) => s.trim())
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

  listBlock(
    "Skills",
    cv.skills,
  );

  listBlock(
    "Languages",
    cv.languages,
  );

  const refs =
    cv.references.filter(
      (e) =>
        e.a ||
        e.b ||
        e.c,
    );

  if (refs.length > 0) {
    heading("References");

    for (const r of refs) {
      if (r.a) {
        text(r.a, {
          size:
            customization.bodySize +
            0.5,
          style: "bold",
          gap: 0,
        });
      }

      const sub = [
        r.b,
        r.c,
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
