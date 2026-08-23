import { jsPDF } from "jspdf";

export type CvEntry = {
  id: string;
  a: string;
  b: string;
  c: string;
  d: string;
};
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

  customization: {
    ...defaultCvCustomization,
  },
});

/*
 * Each template has its own professional accent.
 * The actual PDF layout also changes according
 * to the selected template.
 */
const accents: Record<
  CvTemplate,
  [number, number, number]
> = {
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

const getCustomization = (
  cv: CvData,
): CvCustomization => ({
  ...defaultCvCustomization,
  ...(cv.customization ?? {}),
});

const splitItems = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const isFilled = (entry: CvEntry) =>
  Boolean(
    entry.a ||
      entry.b ||
      entry.c ||
      entry.d,
  );

export function cvToPdfBlob(
  cv: CvData,
): Blob {
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
  });

  const pageW =
    doc.internal.pageSize.getWidth();

  const pageH =
    doc.internal.pageSize.getHeight();

  const customization =
    getCustomization(cv);

  const accent =
    accents[cv.template] ??
    accents.modern;

  const margin = 48;
  const contentW =
    pageW - margin * 2;

  let y = margin;

  const addPage = () => {
    doc.addPage();
    y = margin;

    const bg =
      customization.pageColor;

    doc.setFillColor(
      bg[0],
      bg[1],
      bg[2],
    );

    doc.rect(
      0,
      0,
      pageW,
      pageH,
      "F",
    );
  };

  const ensureSpace = (
    height: number,
  ) => {
    if (
      y + height >
      pageH - margin
    ) {
      addPage();
    }
  };

  const drawBackground = () => {
    const bg =
      customization.pageColor;

    doc.setFillColor(
      bg[0],
      bg[1],
      bg[2],
    );

    doc.rect(
      0,
      0,
      pageW,
      pageH,
      "F",
    );
  };

  drawBackground();

  const getTextX = () => {
    if (
      customization.textAlign ===
      "center"
    ) {
      return pageW / 2;
    }

    if (
      customization.textAlign ===
      "right"
    ) {
      return (
        pageW -
        margin +
        customization.offsetX
      );
    }

    return (
      margin +
      customization.offsetX
    );
  };

  const drawText = (
    value: string,
    options: {
      size?: number;
      bold?: boolean;
      italic?: boolean;
      color?: [number, number, number];
      gap?: number;
    } = {},
  ) => {
    if (!value) return;

    const size =
      options.size ??
      customization.bodySize;

    const color =
      options.color ??
      customization.textColor;

    const style =
      options.bold
        ? "bold"
        : options.italic
          ? "italic"
          : "normal";

    doc.setFont(
      "helvetica",
      style,
    );

    doc.setFontSize(size);

    doc.setTextColor(
      color[0],
      color[1],
      color[2],
    );

    const lines =
      doc.splitTextToSize(
        value,
        contentW,
      ) as string[];

    for (const line of lines) {
      ensureSpace(size + 8);

      const x = getTextX();

      const optionsText =
        customization.textAlign ===
        "center"
          ? { align: "center" as const }
          : customization.textAlign ===
              "right"
            ? { align: "right" as const }
            : undefined;

      if (optionsText) {
        doc.text(
          line,
          x,
          y +
            customization.offsetY,
          optionsText,
        );
      } else {
        doc.text(
          line,
          x,
          y +
            customization.offsetY,
        );
      }

      y += size + 3;
    }

    y +=
      options.gap ??
      4;
  };

  const sectionHeading = (
    label: string,
  ) => {
    ensureSpace(38);

    y += 7;

    doc.setFont(
      "helvetica",
      "bold",
    );

    doc.setFontSize(
      customization.headingSize,
    );

    const color =
      customization.headingColor;

    doc.setTextColor(
      color[0],
      color[1],
      color[2],
    );

    const x =
      getTextX();

    const headingOptions =
      customization.textAlign ===
      "center"
        ? {
            align:
              "center" as const,
          }
        : customization.textAlign ===
            "right"
          ? {
              align:
                "right" as const,
            }
          : undefined;

    if (headingOptions) {
      doc.text(
        label.toUpperCase(),
        x,
        y +
          customization.offsetY,
        headingOptions,
      );
    } else {
      doc.text(
        label.toUpperCase(),
        x,
        y +
          customization.offsetY,
      );
    }

    y += 7;

    doc.setDrawColor(
      color[0],
      color[1],
      color[2],
    );

    doc.setLineWidth(
      cv.template ===
        "minimal-professional"
        ? 0.4
        : 0.8,
    );

    doc.line(
      margin +
        customization.offsetX,
      y,
      pageW -
        margin +
        customization.offsetX,
      y,
    );

    y += 13;
  };

  const contactText = [
    cv.phone,
    cv.email,
    cv.location,
    cv.website,
  ]
    .filter(Boolean)
    .join("  |  ");

  /*
   * HEADER
   */

  const drawHeader = () => {
    const template =
      cv.template;

    const isSidebar =
      template === "sidebar" ||
      template ===
        "modern-sidebar" ||
      template ===
        "two-column";

    const isBoldHeader =
      template ===
        "bold-header" ||
      template ===
        "executive" ||
      template ===
        "modern-executive";

    const isPremium =
      template === "premium" ||
      template === "elegant";

    if (isSidebar) {
      const sidebarW =
        155;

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

      doc.setTextColor(
        255,
        255,
        255,
      );

      doc.setFont(
        "helvetica",
        "bold",
      );

      doc.setFontSize(18);

      doc.text(
        cv.name ||
          "Your Name",
        24,
        45,
        {
          maxWidth:
            sidebarW - 48,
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
          65,
          {
            maxWidth:
              sidebarW - 48,
          },
        );
      }

      let sideY = 105;

      const sideItems = [
        cv.phone,
        cv.email,
        cv.location,
        cv.website,
      ].filter(Boolean);

      doc.setFontSize(8);

      for (const item of sideItems) {
        const lines =
          doc.splitTextToSize(
            item,
            sidebarW - 48,
          ) as string[];

        doc.text(
          lines,
          24,
          sideY,
        );

        sideY +=
          lines.length * 11 +
          7;
      }

      if (splitItems(cv.skills).length) {
        doc.setFont(
          "helvetica",
          "bold",
        );

        doc.setFontSize(9);

        doc.text(
          "SKILLS",
          24,
          sideY + 10,
        );

        sideY += 27;

        doc.setFont(
          "helvetica",
          "normal",
        );

        for (const skill of splitItems(
          cv.skills,
        ).slice(0, 8)) {
          doc.text(
            `• ${skill}`,
            24,
            sideY,
            {
              maxWidth:
                sidebarW - 40,
            },
          );

          sideY += 12;
        }
      }

      y = 40;

      const oldMargin =
        margin;

      void oldMargin;

      return {
        sidebarW,
      };
    }

    if (isBoldHeader) {
      doc.setFillColor(
        accent[0],
        accent[1],
        accent[2],
      );

      doc.rect(
        0,
        0,
        pageW,
        120,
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
        customization.nameSize,
      );

      const headerX =
        customization.textAlign ===
        "center"
          ? pageW / 2
          : customization.textAlign ===
              "right"
            ? pageW - margin
            : margin;

      const align =
        customization.textAlign ===
        "center"
          ? "center"
          : customization.textAlign ===
              "right"
            ? "right"
            : "left";

      doc.text(
        cv.name ||
          "Your Name",
        headerX,
        48,
        {
          align,
        },
      );

      if (cv.title) {
        doc.setFont(
          "helvetica",
          "normal",
        );

        doc.setFontSize(12);

        doc.text(
          cv.title,
          headerX,
          69,
          {
            align,
          },
        );
      }

      if (contactText) {
        doc.setFontSize(8.5);

        doc.text(
          contactText,
          headerX,
          91,
          {
            align,
            maxWidth:
              pageW - 96,
          },
        );
      }

      y = 148;

      return;
    }

    /*
     * Premium / elegant header
     */
    if (isPremium) {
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

      y += 24;

      doc.setFont(
        "helvetica",
        "bold",
      );

      doc.setFontSize(
        customization.nameSize + 2,
      );

      doc.setTextColor(
        accent[0],
        accent[1],
        accent[2],
      );

      doc.text(
        cv.name ||
          "Your Name",
        getTextX(),
        y,
        customization.textAlign ===
          "center"
          ? {
              align:
                "center",
            }
          : customization.textAlign ===
              "right"
            ? {
                align:
                  "right",
              }
            : undefined,
      );

      y += 21;

      if (cv.title) {
        drawText(
          cv.title,
          {
            size: 11,
            color: [
              90,
              90,
              90,
            ],
            gap: 2,
          },
        );
      }

      if (contactText) {
        drawText(
          contactText,
          {
            size: 8.5,
            color: [
              100,
              100,
              100,
            ],
            gap: 5,
          },
        );
      }

      doc.setDrawColor(
        accent[0],
        accent[1],
        accent[2],
      );

      doc.setLineWidth(0.8);

      doc.line(
        margin,
        y,
        pageW - margin,
        y,
      );

      y += 15;

      return;
    }

    /*
     * Standard professional header
     */
    doc.setFont(
      "helvetica",
      "bold",
    );

    doc.setFontSize(
      customization.nameSize,
    );

    doc.setTextColor(
      accent[0],
      accent[1],
      accent[2],
    );

    const align =
      customization.textAlign ===
      "center"
        ? "center"
        : customization.textAlign ===
            "right"
          ? "right"
          : "left";

    const x =
      customization.textAlign ===
      "center"
        ? pageW / 2
        : customization.textAlign ===
            "right"
          ? pageW - margin
          : margin;

    doc.text(
      cv.name ||
        "Your Name",
      x,
      y,
      {
        align,
      },
    );

    y += 23;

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
        x,
        y,
        {
          align,
        },
      );

      y += 16;
    }

    if (contactText) {
      doc.setFontSize(8.5);

      const lines =
        doc.splitTextToSize(
          contactText,
          contentW,
        ) as string[];

      doc.text(
        lines,
        x,
        y,
        {
          align,
        },
      );

      y +=
        lines.length * 11;
    }

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      template ===
        "minimal-professional"
        ? 0.4
        : 1,
    );

    doc.line(
      margin,
      y + 5,
      pageW - margin,
      y + 5,
    );

    y += 21;
  };

  const header =
    drawHeader();

  /*
   * For sidebar layouts,
   * move content into the right column.
   */
  const sidebarMode =
    Boolean(header?.sidebarW);

  const originalContentW =
    contentW;

  const rightMargin =
    sidebarMode
      ? 36
      : margin;

  const leftMargin =
    sidebarMode
      ? (header?.sidebarW ?? 155) +
        28
      : margin;

  const actualContentW =
    sidebarMode
      ? pageW -
        leftMargin -
        rightMargin
      : originalContentW;

  const contentX =
    leftMargin +
    customization.offsetX;

  const drawSection = (
    title: string,
  ) => {
    ensureSpace(34);

    y += 5;

    doc.setFont(
      "helvetica",
      "bold",
    );

    doc.setFontSize(
      customization.headingSize,
    );

    doc.setTextColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.text(
      title.toUpperCase(),
      contentX,
      y,
    );

    y += 7;

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      cv.template ===
        "minimal-professional"
        ? 0.35
        : 0.8,
    );

    doc.line(
      contentX,
      y,
      pageW -
        rightMargin,
      y,
    );

    y += 14;
  };

  const drawContentText = (
    value: string,
    options: {
      size?: number;
      bold?: boolean;
      italic?: boolean;
      gap?: number;
      color?: [
        number,
        number,
        number,
      ];
    } = {},
  ) => {
    if (!value) return;

    const size =
      options.size ??
      customization.bodySize;

    const color =
      options.color ??
      customization.textColor;

    doc.setFont(
      "helvetica",
      options.bold
        ? "bold"
        : options.italic
          ? "italic"
          : "normal",
    );

    doc.setFontSize(size);

    doc.setTextColor(
      color[0],
      color[1],
      color[2],
    );

    const lines =
      doc.splitTextToSize(
        value,
        actualContentW,
      ) as string[];

    for (const line of lines) {
      ensureSpace(size + 7);

      doc.text(
        line,
        contentX,
        y,
      );

      y += size + 3;
    }

    y +=
      options.gap ??
      4;
  };

  /*
   * SUMMARY
   */
  if (cv.summary.trim()) {
    drawSection(
      "Profile Summary",
    );

    drawContentText(
      cv.summary.trim(),
    );
  }

  /*
   * EXPERIENCE
   */
  const experience =
    cv.experience.filter(
      isFilled,
    );

  if (experience.length) {
    drawSection(
      "Experience",
    );

    for (const entry of experience) {
      if (entry.a) {
        drawContentText(
          entry.a,
          {
            size:
              customization.bodySize +
              1,
            bold: true,
            gap: 1,
          },
        );
      }

      const sub = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join(" · ");

      if (sub) {
        drawContentText(
          sub,
          {
            size: Math.max(
              8,
              customization.bodySize -
                0.5,
            ),
            italic: true,
            color: [
              100,
              100,
              100,
            ],
            gap: 2,
          },
        );
      }

      if (entry.d) {
        drawContentText(
          entry.d,
          {
            gap: 7,
          },
        );
      } else {
        y += 5;
      }
    }
  }

  /*
   * EDUCATION
   */
  const education =
    cv.education.filter(
      isFilled,
    );

  if (education.length) {
    drawSection(
      "Education",
    );

    for (const entry of education) {
      if (entry.a) {
        drawContentText(
          entry.a,
          {
            size:
              customization.bodySize +
              1,
            bold: true,
            gap: 1,
          },
        );
      }

      const sub = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join(" · ");

      if (sub) {
        drawContentText(
          sub,
          {
            size: Math.max(
              8,
              customization.bodySize -
                0.5,
            ),
            italic: true,
            color: [
              100,
              100,
              100,
            ],
            gap: 2,
          },
        );
      }

      if (entry.d) {
        drawContentText(
          entry.d,
          {
            gap: 7,
          },
        );
      }
    }
  }

  /*
   * SKILLS
   */
  const skills =
    splitItems(
      cv.skills,
    );

  if (skills.length) {
    drawSection(
      "Skills",
    );

    drawContentText(
      skills.join(
        "  •  ",
      ),
    );
  }

  /*
   * LANGUAGES
   */
  const languages =
    splitItems(
      cv.languages,
    );

  if (languages.length) {
    drawSection(
      "Languages",
    );

    drawContentText(
      languages.join(
        "  •  ",
      ),
    );
  }

  /*
   * REFERENCES
   */
  const references =
    cv.references.filter(
      isFilled,
    );

  if (references.length) {
    drawSection(
      "References",
    );

    for (const entry of references) {
      if (entry.a) {
        drawContentText(
          entry.a,
          {
            size:
              customization.bodySize +
              0.5,
            bold: true,
            gap: 1,
          },
        );
      }

      const sub = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join(" · ");

      if (sub) {
        drawContentText(
          sub,
          {
            size: Math.max(
              8,
              customization.bodySize -
                0.5,
            ),
            color: [
              100,
              100,
              100,
            ],
            gap: 5,
          },
        );
      }
    }
  }

  /*
   * Template-specific finishing touches.
   */
  if (
    cv.template ===
    "timeline"
  ) {
    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(1);

    doc.line(
      contentX - 10,
      150,
      contentX - 10,
      pageH - 50,
    );
  }

  if (
    cv.template ===
    "corporate"
  ) {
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

  if (
    cv.template ===
      "creative" ||
    cv.template ===
      "designer"
  ) {
    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.circle(
      pageW - 25,
      25,
      9,
      "F",
    );
  }

  if (
    cv.template ===
    "formal"
  ) {
    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(0.6);

    doc.rect(
      18,
      18,
      pageW - 36,
      pageH - 36,
    );
  }

  return doc.output(
    "blob",
  );
}
