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

export const professionalTemplates: {
  id: CvProfessionalTemplate;
  label: string;
}[] = [
  { id: "professional-classic", label: "Professional Classic" },
  { id: "executive", label: "Executive Elite" },
  { id: "corporate", label: "Corporate Pro" },
  { id: "modern-business", label: "Modern Business" },
  { id: "clean-professional", label: "Clean Professional" },
  { id: "elegant", label: "Elegant" },
  { id: "minimal-professional", label: "Minimal Pro" },
  { id: "two-column", label: "Two Column" },
  { id: "sidebar", label: "Professional Sidebar" },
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
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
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

/* -------------------------------------------------------
   TEMPLATE COLORS
------------------------------------------------------- */

const accents: Record<CvTemplate, [number, number, number]> = {
  classic: [40, 60, 90],
  modern: [21, 128, 96],
  minimal: [55, 55, 55],

  "professional-classic": [38, 62, 94],
  executive: [30, 38, 60],
  corporate: [25, 82, 135],
  "modern-business": [15, 125, 150],
  "clean-professional": [48, 92, 112],
  elegant: [105, 68, 92],
  "minimal-professional": [60, 60, 60],
  "two-column": [45, 82, 118],
  sidebar: [35, 78, 105],
  "modern-sidebar": [15, 125, 125],
  "ats-friendly": [50, 58, 68],
  "ats-professional": [35, 70, 100],
  timeline: [48, 90, 120],
  academic: [65, 68, 90],
  student: [40, 105, 135],
  "fresh-graduate": [25, 135, 145],
  creative: [135, 70, 90],
  designer: [105, 65, 125],
  "photo-professional": [45, 78, 105],
  international: [30, 92, 100],
  compact: [65, 75, 85],
  "bold-header": [25, 70, 110],
  formal: [48, 52, 62],
  premium: [105, 82, 42],
  "modern-executive": [25, 82, 112],
};

const getCustomization = (cv: CvData): CvCustomization => ({
  ...defaultCvCustomization,
  ...(cv.customization ?? {}),
});

const splitItems = (value: string) =>
  value
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

const isFilled = (entry: CvEntry) =>
  Boolean(entry.a || entry.b || entry.c || entry.d);

/* -------------------------------------------------------
   PDF
------------------------------------------------------- */

export function cvToPdfBlob(cv: CvData): Blob {
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
  });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  const custom = getCustomization(cv);
  const accent = accents[cv.template] ?? accents.modern;

  const margin = 46;
  let y = margin;

  const isSidebar =
    cv.template === "sidebar" ||
    cv.template === "modern-sidebar" ||
    cv.template === "two-column";

  const isBold =
    cv.template === "bold-header" ||
    cv.template === "executive" ||
    cv.template === "modern-executive";

  const isPremium =
    cv.template === "premium" ||
    cv.template === "elegant";

  const isCreative =
    cv.template === "creative" ||
    cv.template === "designer";

  const isFormal = cv.template === "formal";
  const isTimeline = cv.template === "timeline";
  const isCorporate = cv.template === "corporate";

  const contact = [
    cv.phone,
    cv.email,
    cv.location,
    cv.website,
  ]
    .filter(Boolean)
    .join("  |  ");

  const bg = custom.pageColor;

  const fillBackground = () => {
    doc.setFillColor(bg[0], bg[1], bg[2]);
    doc.rect(0, 0, pageW, pageH, "F");
  };

  const addPage = () => {
    doc.addPage();
    fillBackground();
    y = margin;

    if (isSidebar) {
      drawSidebar();
    }
  };

  const ensureSpace = (height: number) => {
    if (y + height > pageH - margin) {
      addPage();
    }
  };

  fillBackground();

  /* ---------------------------------------------------
     SIDEBAR
  --------------------------------------------------- */

  const sidebarW = 158;

  const drawSidebar = () => {
    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.rect(
      0,
      0,
      sidebarW,
      pageH,
      "F",
    );
  };

  if (isSidebar) {
    drawSidebar();
  }

  const contentLeft = isSidebar
    ? sidebarW + 30
    : margin;

  const contentRight = margin;

  const contentW =
    pageW -
    contentLeft -
    contentRight;

  const textX =
    custom.textAlign === "center"
      ? contentLeft + contentW / 2
      : custom.textAlign === "right"
        ? pageW - contentRight
        : contentLeft;

  const align =
    custom.textAlign === "center"
      ? "center"
      : custom.textAlign === "right"
        ? "right"
        : "left";

  /* ---------------------------------------------------
     TEXT HELPERS
  --------------------------------------------------- */

  const drawText = (
    value: string,
    size = custom.bodySize,
    bold = false,
    color = custom.textColor,
    gap = 4,
  ) => {
    if (!value) return;

    doc.setFont(
      "helvetica",
      bold ? "bold" : "normal",
    );

    doc.setFontSize(size);

    doc.setTextColor(
      color[0],
      color[1],
      color[2],
    );

    const lines = doc.splitTextToSize(
      value,
      contentW,
    ) as string[];

    for (const line of lines) {
      ensureSpace(size + 7);

      doc.text(
        line,
        textX,
        y + custom.offsetY,
        {
          align,
        },
      );

      y += size + 3;
    }

    y += gap;
  };

  const section = (title: string) => {
    ensureSpace(38);

    y += 6;

    doc.setFont(
      "helvetica",
      "bold",
    );

    doc.setFontSize(
      custom.headingSize,
    );

    doc.setTextColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.text(
      title.toUpperCase(),
      textX,
      y + custom.offsetY,
      { align },
    );

    y += 7;

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      cv.template === "minimal" ||
      cv.template === "minimal-professional"
        ? 0.4
        : 0.8,
    );

    doc.line(
      contentLeft,
      y,
      pageW - contentRight,
      y,
    );

    y += 14;
  };

  /* ---------------------------------------------------
     HEADER
  --------------------------------------------------- */

  if (isSidebar) {
    doc.setTextColor(255, 255, 255);

    doc.setFont(
      "helvetica",
      "bold",
    );

    doc.setFontSize(18);

    doc.text(
      cv.name || "Your Name",
      24,
      45,
      {
        maxWidth: sidebarW - 42,
      },
    );

    if (cv.title) {
      doc.setFont(
        "helvetica",
        "normal",
      );

      doc.setFontSize(9);

      doc.text(
        cv.title,
        24,
        66,
        {
          maxWidth: sidebarW - 42,
        },
      );
    }

    let sideY = 105;

    doc.setFontSize(8);

    for (const item of [
      cv.phone,
      cv.email,
      cv.location,
      cv.website,
    ].filter(Boolean)) {
      const lines = doc.splitTextToSize(
        item,
        sidebarW - 42,
      ) as string[];

      doc.text(
        lines,
        24,
        sideY,
      );

      sideY +=
        lines.length * 10 +
        7;
    }

    const sideSkills = splitItems(cv.skills);

    if (sideSkills.length) {
      doc.setFont(
        "helvetica",
        "bold",
      );

      doc.setFontSize(9);

      doc.text(
        "SKILLS",
        24,
        sideY + 12,
      );

      sideY += 30;

      doc.setFont(
        "helvetica",
        "normal",
      );

      for (const skill of sideSkills.slice(0, 8)) {
        doc.text(
          `• ${skill}`,
          24,
          sideY,
          {
            maxWidth: sidebarW - 35,
          },
        );

        sideY += 13;
      }
    }

    y = 48;
  } else if (isBold) {
    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.rect(
      0,
      0,
      pageW,
      118,
      "F",
    );

    doc.setTextColor(
      255,
      255,
      255,
    );

    doc.setFont(
      "helvetica",
      "bold",
    );

    doc.setFontSize(
      custom.nameSize,
    );

    doc.text(
      cv.name || "Your Name",
      textX,
      48,
      { align },
    );

    if (cv.title) {
      doc.setFont(
        "helvetica",
        "normal",
      );

      doc.setFontSize(12);

      doc.text(
        cv.title,
        textX,
        70,
        { align },
      );
    }

    if (contact) {
      doc.setFontSize(8.5);

      doc.text(
        contact,
        textX,
        93,
        {
          align,
          maxWidth: pageW - 92,
        },
      );
    }

    y = 148;
  } else if (isPremium) {
    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(2);

    doc.line(
      margin,
      y,
      pageW - margin,
      y,
    );

    y += 25;

    doc.setFont(
      "helvetica",
      "bold",
    );

    doc.setFontSize(
      custom.nameSize + 2,
    );

    doc.setTextColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.text(
      cv.name || "Your Name",
      textX,
      y,
      { align },
    );

    y += 22;

    if (cv.title) {
      drawText(
        cv.title,
        11,
        false,
        [90, 90, 90],
        2,
      );
    }

    if (contact) {
      drawText(
        contact,
        8.5,
        false,
        [100, 100, 100],
        6,
      );
    }

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.line(
      margin,
      y,
      pageW - margin,
      y,
    );

    y += 16;
  } else {
    doc.setFont(
      "helvetica",
      "bold",
    );

    doc.setFontSize(
      custom.nameSize,
    );

    doc.setTextColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.text(
      cv.name || "Your Name",
      textX,
      y,
      { align },
    );

    y += 24;

    if (cv.title) {
      doc.setFont(
        "helvetica",
        "normal",
      );

      doc.setFontSize(11);

      doc.setTextColor(
        90,
        90,
        90,
      );

      doc.text(
        cv.title,
        textX,
        y,
        { align },
      );

      y += 16;
    }

    if (contact) {
      doc.setFontSize(8.5);

      doc.text(
        contact,
        textX,
        y,
        {
          align,
          maxWidth: contentW,
        },
      );

      y += 13;
    }

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      cv.template === "minimal-professional"
        ? 0.4
        : 1,
    );

    doc.line(
      contentLeft,
      y + 5,
      pageW - contentRight,
      y + 5,
    );

    y += 21;
  }

  /* ---------------------------------------------------
     SPECIAL TOP DESIGN
  --------------------------------------------------- */

  if (isCorporate) {
    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.rect(
      0,
      0,
      8,
      pageH,
      "F",
    );
  }

  if (isCreative) {
    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.circle(
      pageW - 28,
      28,
      10,
      "F",
    );
  }

  if (isFormal) {
    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(0.7);

    doc.rect(
      18,
      18,
      pageW - 36,
      pageH - 36,
    );
  }

  /* ---------------------------------------------------
     SUMMARY
  --------------------------------------------------- */

  if (cv.summary.trim()) {
    section("Profile Summary");
    drawText(cv.summary.trim());
  }

  /* ---------------------------------------------------
     EXPERIENCE
  --------------------------------------------------- */

  const experience = cv.experience.filter(isFilled);

  if (experience.length) {
    section("Experience");

    for (const entry of experience) {
      if (entry.a) {
        drawText(
          entry.a,
          custom.bodySize + 1,
          true,
          custom.textColor,
          1,
        );
      }

      const meta = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join(" · ");

      if (meta) {
        drawText(
          meta,
          Math.max(8, custom.bodySize - 0.5),
          false,
          [100, 100, 100],
          2,
        );
      }

      if (entry.d) {
        drawText(
          entry.d,
          custom.bodySize,
          false,
          custom.textColor,
          7,
        );
      }
    }
  }

  /* ---------------------------------------------------
     EDUCATION
  --------------------------------------------------- */

  const education = cv.education.filter(isFilled);

  if (education.length) {
    section("Education");

    for (const entry of education) {
      if (entry.a) {
        drawText(
          entry.a,
          custom.bodySize + 1,
          true,
          custom.textColor,
          1,
        );
      }

      const meta = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join(" · ");

      if (meta) {
        drawText(
          meta,
          Math.max(8, custom.bodySize - 0.5),
          false,
          [100, 100, 100],
          2,
        );
      }

      if (entry.d) {
        drawText(
          entry.d,
          custom.bodySize,
          false,
          custom.textColor,
          7,
        );
      }
    }
  }

  /* ---------------------------------------------------
     SKILLS
  --------------------------------------------------- */

  const skills = splitItems(cv.skills);

  if (skills.length && !isSidebar) {
    section("Skills");

    if (
      cv.template === "creative" ||
      cv.template === "designer"
    ) {
      drawText(
        skills.join("  ◆  "),
      );
    } else {
      drawText(
        skills.join("  •  "),
      );
    }
  }

  /* ---------------------------------------------------
     LANGUAGES
  --------------------------------------------------- */

  const languages = splitItems(cv.languages);

  if (languages.length) {
    section("Languages");

    drawText(
      languages.join("  •  "),
    );
  }

  /* ---------------------------------------------------
     REFERENCES
  --------------------------------------------------- */

  const references = cv.references.filter(isFilled);

  if (references.length) {
    section("References");

    for (const entry of references) {
      if (entry.a) {
        drawText(
          entry.a,
          custom.bodySize + 0.5,
          true,
          custom.textColor,
          1,
        );
      }

      const meta = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join(" · ");

      if (meta) {
        drawText(
          meta,
          Math.max(8, custom.bodySize - 0.5),
          false,
          [100, 100, 100],
          5,
        );
      }
    }
  }

  /* ---------------------------------------------------
     TIMELINE DESIGN
  --------------------------------------------------- */

  if (isTimeline) {
    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(1);

    doc.line(
      contentLeft - 10,
      150,
      contentLeft - 10,
      pageH - 50,
    );
  }

  /* ---------------------------------------------------
     PAGE FOOTER
  --------------------------------------------------- */

  const pages = doc.getNumberOfPages();

  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);

    doc.setFont(
      "helvetica",
      "normal",
    );

    doc.setFontSize(7);

    doc.setTextColor(
      140,
      140,
      140,
    );

    doc.text(
      `${i} / ${pages}`,
      pageW - margin,
      pageH - 20,
      {
        align: "right",
      },
    );
  }

  return doc.output("blob");
}
