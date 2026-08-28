import { jsPDF } from "jspdf";

/* =========================================================
   TYPES
========================================================= */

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
  textColor: [35, 35, 35],
  headingColor: [40, 70, 100],
  nameSize: 24,
  headingSize: 11,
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
  photo?: string;
  customization?: CvCustomization;
};

/* =========================================================
   BASIC HELPERS
========================================================= */

export const newEntry = (): CvEntry => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
  a: "",
  b: "",
  c: "",
  d: "",
});

export const emptyCv = (): CvData => ({
  template: "professional-classic",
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
  photo: "",
  customization: { ...defaultCvCustomization },
});

/* =========================================================
   DESIGN SYSTEM
========================================================= */

type Design = {
  accent: [number, number, number];
  secondary: [number, number, number];
  style:
    | "classic"
    | "executive"
    | "corporate"
    | "modern"
    | "clean"
    | "elegant"
    | "minimal"
    | "columns"
    | "sidebar"
    | "sidebar-light"
    | "ats"
    | "timeline"
    | "academic"
    | "student"
    | "graduate"
    | "creative"
    | "designer"
    | "photo"
    | "international"
    | "compact"
    | "bold"
    | "formal"
    | "premium"
    | "modern-executive";
};

const designs: Record<CvProfessionalTemplate, Design> = {
  "professional-classic": {
    accent: [38, 62, 94],
    secondary: [90, 100, 112],
    style: "classic",
  },

  executive: {
    accent: [29, 39, 62],
    secondary: [150, 125, 75],
    style: "executive",
  },

  corporate: {
    accent: [25, 82, 135],
    secondary: [224, 235, 244],
    style: "corporate",
  },

  "modern-business": {
    accent: [12, 122, 148],
    secondary: [225, 245, 247],
    style: "modern",
  },

  "clean-professional": {
    accent: [45, 88, 108],
    secondary: [225, 231, 235],
    style: "clean",
  },

  elegant: {
    accent: [106, 65, 91],
    secondary: [235, 224, 232],
    style: "elegant",
  },

  "minimal-professional": {
    accent: [58, 58, 58],
    secondary: [125, 125, 125],
    style: "minimal",
  },

  "two-column": {
    accent: [43, 82, 118],
    secondary: [229, 237, 244],
    style: "columns",
  },

  sidebar: {
    accent: [32, 76, 104],
    secondary: [225, 235, 241],
    style: "sidebar",
  },

  "modern-sidebar": {
    accent: [11, 124, 122],
    secondary: [220, 242, 239],
    style: "sidebar-light",
  },

  "ats-friendly": {
    accent: [48, 55, 64],
    secondary: [110, 110, 110],
    style: "ats",
  },

  "ats-professional": {
    accent: [32, 68, 98],
    secondary: [105, 110, 116],
    style: "ats",
  },

  timeline: {
    accent: [45, 91, 121],
    secondary: [218, 229, 238],
    style: "timeline",
  },

  academic: {
    accent: [63, 67, 91],
    secondary: [105, 105, 115],
    style: "academic",
  },

  student: {
    accent: [38, 103, 136],
    secondary: [225, 239, 246],
    style: "student",
  },

  "fresh-graduate": {
    accent: [23, 135, 143],
    secondary: [220, 243, 243],
    style: "graduate",
  },

  creative: {
    accent: [139, 67, 89],
    secondary: [247, 225, 232],
    style: "creative",
  },

  designer: {
    accent: [101, 60, 126],
    secondary: [235, 222, 243],
    style: "designer",
  },

  "photo-professional": {
    accent: [42, 76, 103],
    secondary: [225, 234, 241],
    style: "photo",
  },

  international: {
    accent: [28, 91, 101],
    secondary: [222, 239, 241],
    style: "international",
  },

  compact: {
    accent: [62, 73, 84],
    secondary: [225, 228, 231],
    style: "compact",
  },

  "bold-header": {
    accent: [25, 70, 111],
    secondary: [218, 230, 240],
    style: "bold",
  },

  formal: {
    accent: [48, 52, 62],
    secondary: [120, 120, 120],
    style: "formal",
  },

  premium: {
    accent: [111, 82, 42],
    secondary: [241, 233, 216],
    style: "premium",
  },

  "modern-executive": {
    accent: [28, 79, 108],
    secondary: [222, 235, 242],
    style: "modern-executive",
  },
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
    .map((x) => x.trim())
    .filter(Boolean);

const filled = (entry: CvEntry) =>
  Boolean(
    entry.a ||
    entry.b ||
    entry.c ||
    entry.d,
  );

/* =========================================================
   PHOTO HELPERS
========================================================= */

const getImageFormat = (
  photo: string,
): "JPEG" | "PNG" | "WEBP" => {
  const value = photo.toLowerCase();

  if (
    value.startsWith("data:image/png") ||
    value.includes(".png")
  ) {
    return "PNG";
  }

  if (
    value.startsWith("data:image/webp") ||
    value.includes(".webp")
  ) {
    return "WEBP";
  }

  return "JPEG";
};

const addPhotoToPdf = (
  doc: jsPDF,
  photo: string,
  x: number,
  y: number,
  size: number,
  shape: "circle" | "square" = "circle",
): void => {
  try {
    if (!photo || !photo.trim()) {
      return;
    }

    const image = photo.trim();
    const format = getImageFormat(image);

    /*
      Photo is added exactly once at the location
      requested by the template.
    */

    doc.addImage(
      image,
      format,
      x,
      y,
      size,
      size,
      undefined,
      "FAST",
    );

    if (shape === "circle") {
      doc.setDrawColor(
        200,
        200,
        200,
      );

      doc.setLineWidth(0.8);

      doc.ellipse(
        x + size / 2,
        y + size / 2,
        size / 2,
        size / 2,
      );
    }
  } catch (error) {
    console.warn(
      "CV photo could not be added:",
      error,
    );
  }
};

/* =========================================================
   PDF GENERATION
========================================================= */

export function cvToPdfBlob(
  cv: CvData,
): Blob {
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
    compress: true,
  });

  const W =
    doc.internal.pageSize.getWidth();

  const H =
    doc.internal.pageSize.getHeight();

  const custom =
    getCustomization(cv);

  const template =
    designs[
      cv.template as CvProfessionalTemplate
    ] ??
    designs["professional-classic"];

  const accent =
    template.accent;

  const secondary =
    template.secondary;

  const style =
    template.style;

  const margin =
    style === "compact"
      ? 32
      : style === "formal"
        ? 48
        : 44;

  let y = margin;

  const sidebar =
    style === "sidebar" ||
    style === "sidebar-light" ||
    style === "columns";

  const sideW =
    style === "columns"
      ? 155
      : 170;

  const left =
    sidebar
      ? sideW + 28
      : margin;

  const right = margin;

  const width =
    W - left - right;

  const align =
    custom.textAlign === "center"
      ? "center"
      : custom.textAlign === "right"
        ? "right"
        : "left";

  const textX =
    align === "center"
      ? left + width / 2
      : align === "right"
        ? W - right
        : left;

  /* =======================================================
     TEXT
  ======================================================= */

  const setText = (
    color: [number, number, number],
    size: number,
    bold = false,
  ) => {
    doc.setTextColor(
      color[0],
      color[1],
      color[2],
    );

    doc.setFont(
      "helvetica",
      bold
        ? "bold"
        : "normal",
    );

    doc.setFontSize(size);
  };

  /* =======================================================
     PAGE BACKGROUND
  ======================================================= */

  const background = () => {
    doc.setFillColor(
      custom.pageColor[0],
      custom.pageColor[1],
      custom.pageColor[2],
    );

    doc.rect(
      0,
      0,
      W,
      H,
      "F",
    );
  };

  /* =======================================================
     SIDEBAR
  ======================================================= */

  const drawSidebar = () => {
    if (!sidebar) {
      return;
    }

    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.rect(
      0,
      0,
      sideW,
      H,
      "F",
    );
  };

  /* =======================================================
     NEW PAGE
  ======================================================= */

  const newPage = () => {
    doc.addPage();

    background();
    drawSidebar();

    y = margin;
  };

  /* =======================================================
     PAGE SPACE CHECK
  ======================================================= */

  const ensure = (
    needed: number,
  ) => {
    if (
      y + needed >
      H - 38
    ) {
      newPage();
    }
  };

  /* =======================================================
     WRITE TEXT
  ======================================================= */

  const write = (
    value: string,
    size = custom.bodySize,
    color = custom.textColor,
    bold = false,
    gap = 4,
    maxWidth = width,
  ) => {
    if (
      !value ||
      !value.trim()
    ) {
      return;
    }

    setText(
      color,
      size,
      bold,
    );

    const lines =
      doc.splitTextToSize(
        value.trim(),
        maxWidth,
      ) as string[];

    for (
      const line of lines
    ) {
      ensure(size + 8);

      doc.text(
        line,
        textX +
          custom.offsetX,
        y +
          custom.offsetY,
        {
          align,
        },
      );

      y +=
        size + 3;
    }

    y += gap;
  };

  /* =======================================================
     SECTION HEADING
  ======================================================= */

  const heading = (
    title: string,
  ) => {
    ensure(34);

    y +=
      style === "compact"
        ? 4
        : 9;

    setText(
      custom.headingColor ??
        accent,
      custom.headingSize,
      true,
    );

    doc.text(
      title.toUpperCase(),
      textX +
        custom.offsetX,
      y +
        custom.offsetY,
      {
        align,
      },
    );

    y += 6;

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      style === "minimal" ||
      style === "ats"
        ? 0.5
        : 0.9,
    );

    doc.line(
      left,
      y,
      W - right,
      y,
    );

    y +=
      style === "compact"
        ? 9
        : 13;
  };

  /* =======================================================
     START PAGE
  ======================================================= */

  background();
  drawSidebar();

  /* =======================================================
     SIDEBAR PHOTO
  ======================================================= */

  if (
    sidebar &&
    cv.photo
  ) {
    const photoSize = 70;

    const photoX =
      (sideW - photoSize) /
      2;

    const photoY = 28;

    addPhotoToPdf(
      doc,
      cv.photo,
      photoX,
      photoY,
      photoSize,
      "circle",
    );

    y =
      photoY +
      photoSize +
      18;
  } else if (
    sidebar
  ) {
    setText(
      [255, 255, 255],
      18,
      true,
    );

    const initials =
      cv.name
        .split(/\s+/)
        .map(
          (p) => p[0],
        )
        .slice(0, 2)
        .join("")
        .toUpperCase() ||
      "CV";

    doc.text(
      initials,
      sideW / 2,
      70,
      {
        align: "center",
      },
    );

    y = 98;
  }

  /* =======================================================
     DECORATIVE DESIGNS
  ======================================================= */

  if (
    style === "formal"
  ) {
    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      0.8,
    );

    doc.rect(
      17,
      17,
      W - 34,
      H - 34,
    );
  }

  if (
    style === "corporate"
  ) {
    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.rect(
      0,
      0,
      9,
      H,
      "F",
    );
  }

  if (
    style === "creative"
  ) {
    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.circle(
      W - 34,
      32,
      17,
      "F",
    );

    doc.circle(
      W - 72,
      32,
      8,
      "F",
    );
  }

  if (
    style === "designer"
  ) {
    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.rect(
      W - 55,
      0,
      55,
      H,
      "F",
    );
  }

  if (
    style === "premium"
  ) {
    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(2);

    doc.line(
      margin,
      26,
      W - margin,
      26,
    );
  }

  /* =======================================================
     CONTACT
  ======================================================= */

  const contact = [
    cv.phone,
    cv.email,
    cv.location,
    cv.website,
  ]
    .filter(Boolean)
    .join("  •  ");

  /* =======================================================
     SIDEBAR TEMPLATES
  ======================================================= */

  if (
    style === "sidebar" ||
    style === "sidebar-light" ||
    style === "columns"
  ) {
    setText(
      [255, 255, 255],
      18,
      true,
    );

    const sideNameLines =
      doc.splitTextToSize(
        cv.name ||
          "Your Name",
        sideW - 40,
      );

    doc.text(
      sideNameLines,
      22,
      y,
    );

    let sy =
      y +
      sideNameLines.length *
        20;

    if (cv.title) {
      setText(
        [240, 245, 248],
        9,
      );

      const lines =
        doc.splitTextToSize(
          cv.title,
          sideW - 40,
        );

      doc.text(
        lines,
        22,
        sy,
      );

      sy +=
        lines.length *
          11 +
        22;
    } else {
      sy += 20;
    }

    if (contact) {
      setText(
        [235, 242, 246],
        8,
      );

      const lines =
        doc.splitTextToSize(
          contact.replace(
            /  •  /g,
            "\n",
          ),
          sideW - 38,
        );

      doc.text(
        lines,
        22,
        sy,
      );

      sy +=
        lines.length *
          10 +
        20;
    }

    const sideSkills =
      splitItems(
        cv.skills,
      );

    if (
      sideSkills.length
    ) {
      setText(
        [255, 255, 255],
        9,
        true,
      );

      doc.text(
        "SKILLS",
        22,
        sy,
      );

      sy += 15;

      setText(
        [240, 245, 248],
        8,
      );

      for (
        const skill of sideSkills.slice(
          0,
          9,
        )
      ) {
        const lines =
          doc.splitTextToSize(
            `• ${skill}`,
            sideW - 32,
          );

        doc.text(
          lines,
          22,
          sy,
        );

        sy +=
          lines.length *
            10 +
          4;
      }
    }

    y = 48;

    setText(
      accent,
      custom.nameSize,
      true,
    );

    doc.text(
      cv.name ||
        "Your Name",
      textX +
        custom.offsetX,
      y +
        custom.offsetY,
      {
        align,
      },
    );

    y += 25;

    if (cv.title) {
      write(
        cv.title,
        11,
        secondary,
        false,
        3,
      );
    }

    if (contact) {
      write(
        contact,
        8.5,
        [95, 95, 95],
        false,
        7,
      );
    }
  }

  /* =======================================================
     EXECUTIVE / BOLD HEADER
  ======================================================= */

  else if (
    style === "bold" ||
    style === "executive"
  ) {
    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    const headerH =
      style === "executive"
        ? 132
        : 120;

    doc.rect(
      0,
      0,
      W,
      headerH,
      "F",
    );

    /*
      ONE PHOTO ONLY
    */

    if (cv.photo) {
      const photoSize =
        style === "executive"
          ? 75
          : 65;

      const photoX =
        W -
        margin -
        photoSize -
        10;

      const photoY =
        (headerH -
          photoSize) /
        2;

      addPhotoToPdf(
        doc,
        cv.photo,
        photoX,
        photoY,
        photoSize,
        "circle",
      );
    }

    setText(
      [255, 255, 255],
      custom.nameSize +
        (style === "executive"
          ? 3
          : 0),
      true,
    );

    doc.text(
      cv.name ||
        "Your Name",
      textX,
      50,
      {
        align,
      },
    );

    if (cv.title) {
      setText(
        [238, 244, 248],
        12,
      );

      doc.text(
        cv.title,
        textX,
        74,
        {
          align,
        },
      );
    }

    if (contact) {
      setText(
        [230, 238, 243],
        8.5,
      );

      doc.text(
        contact,
        textX,
        98,
        {
          align,
          maxWidth:
            W - 90,
        },
      );
    }

    y =
      headerH + 28;
  }

  /* =======================================================
     PHOTO PROFESSIONAL
     IMPORTANT: This template has its own header.
     It is NOT allowed to enter the normal header below.
  ======================================================= */

  else if (
    style === "photo"
  ) {
    const photoSize = 78;

    const photoX =
      W -
      margin -
      photoSize;

    const photoY = 30;

    setText(
      accent,
      custom.nameSize + 2,
      true,
    );

    doc.text(
      cv.name ||
        "Your Name",
      left,
      58,
    );

    if (cv.title) {
      setText(
        secondary,
        11,
      );

      doc.text(
        cv.title,
        left,
        82,
      );
    }

    if (contact) {
      setText(
        [100, 100, 100],
        8.5,
      );

      const contactLines =
        doc.splitTextToSize(
          contact,
          width - 100,
        );

      doc.text(
        contactLines,
        left,
        102,
      );
    }

    if (cv.photo) {
      addPhotoToPdf(
        doc,
        cv.photo,
        photoX,
        photoY,
        photoSize,
        "circle",
      );

      doc.setDrawColor(
        accent[0],
        accent[1],
        accent[2],
      );

      doc.setLineWidth(
        1.2,
      );

      doc.ellipse(
        photoX +
          photoSize / 2,
        photoY +
          photoSize / 2,
        photoSize / 2,
        photoSize / 2,
      );
    } else {
      doc.setDrawColor(
        accent[0],
        accent[1],
        accent[2],
      );

      doc.setLineWidth(1);

      doc.circle(
        photoX +
          photoSize / 2,
        photoY +
          photoSize / 2,
        photoSize / 2,
      );

      setText(
        accent,
        7,
        true,
      );

      doc.text(
        "PHOTO",
        photoX +
          photoSize / 2,
        photoY +
          photoSize / 2 +
          3,
        {
          align: "center",
        },
      );
    }

    y = 132;

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      1,
    );

    doc.line(
      left,
      y,
      W - right,
      y,
    );

    y += 18;
  }

  /* =======================================================
     MODERN TEMPLATES
  ======================================================= */

  else if (
    style === "modern" ||
    style === "modern-executive"
  ) {
    setText(
      accent,
      custom.nameSize + 2,
      true,
    );

    doc.text(
      cv.name ||
        "Your Name",
      textX +
        custom.offsetX,
      y +
        custom.offsetY,
      {
        align,
      },
    );

    y += 25;

    if (cv.title) {
      write(
        cv.title,
        11,
        [90, 95, 100],
        false,
        2,
      );
    }

    if (contact) {
      write(
        contact,
        8.5,
        [100, 100, 100],
        false,
        5,
      );
    }

    /*
      ONE PHOTO ONLY
    */

    if (cv.photo) {
      const photoSize = 60;

      const photoX =
        align === "left"
          ? W -
            margin -
            photoSize
          : align === "center"
            ? (W -
                photoSize) /
              2
            : margin;

      const photoY =
        margin;

      addPhotoToPdf(
        doc,
        cv.photo,
        photoX,
        photoY,
        photoSize,
        "circle",
      );
    }

    doc.setFillColor(
      accent[0],
      accent[1],
      accent[2],
    );

    if (
      style ===
      "modern-executive"
    ) {
      doc.roundedRect(
        left,
        y,
        width,
        5,
        2.5,
        2.5,
        "F",
      );
    } else {
      doc.rect(
        left,
        y,
        width,
        3,
        "F",
      );
    }

    y += 19;
  }

  /* =======================================================
     PREMIUM / ELEGANT
  ======================================================= */

  else if (
    style === "premium" ||
    style === "elegant"
  ) {
    setText(
      accent,
      custom.nameSize + 3,
      true,
    );

    doc.text(
      cv.name ||
        "Your Name",
      textX +
        custom.offsetX,
      y +
        8 +
        custom.offsetY,
      {
        align,
      },
    );

    y += 35;

    if (cv.title) {
      write(
        cv.title,
        11,
        [90, 90, 90],
        false,
        2,
      );
    }

    if (contact) {
      write(
        contact,
        8.5,
        [105, 105, 105],
        false,
        7,
      );
    }

    /*
      ONE PHOTO ONLY
    */

    if (cv.photo) {
      const photoSize = 60;

      const photoX =
        W -
        right -
        photoSize;

      const photoY =
        margin;

      addPhotoToPdf(
        doc,
        cv.photo,
        photoX,
        photoY,
        photoSize,
        "circle",
      );
    }

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      style === "premium"
        ? 1.5
        : 0.8,
    );

    doc.line(
      left,
      y,
      W - right,
      y,
    );

    y += 17;
  }

  /* =======================================================
     NORMAL TEMPLATES
  ======================================================= */

  else {
    setText(
      accent,
      custom.nameSize,
      true,
    );

    doc.text(
      cv.name ||
        "Your Name",
      textX +
        custom.offsetX,
      y +
        custom.offsetY,
      {
        align,
      },
    );

    y += 25;

    if (cv.title) {
      write(
        cv.title,
        11,
        [95, 95, 95],
        false,
        2,
      );
    }

    if (contact) {
      write(
        contact,
        8.5,
        [100, 100, 100],
        false,
        5,
      );
    }

    /*
      ONE PHOTO ONLY
    */

    if (cv.photo) {
      const photoSize = 60;

      const photoX =
        align === "left"
          ? W -
            margin -
            photoSize
          : align === "center"
            ? (W -
                photoSize) /
              2
            : margin;

      const photoY =
        margin;

      addPhotoToPdf(
        doc,
        cv.photo,
        photoX,
        photoY,
        photoSize,
        "circle",
      );
    }

    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      style === "minimal" ||
      style === "ats"
        ? 0.5
        : 1,
    );

    doc.line(
      left,
      y,
      W - right,
      y,
    );

    y += 18;
  }

  /* =======================================================
     PROFILE SUMMARY
  ======================================================= */

  if (
    cv.summary &&
    cv.summary.trim()
  ) {
    heading(
      "Profile Summary",
    );

    write(
      cv.summary,
      custom.bodySize,
      custom.textColor,
      false,
      6,
    );
  }

  /* =======================================================
     EXPERIENCE
  ======================================================= */

  const experience =
    cv.experience.filter(
      filled,
    );

  if (
    experience.length
  ) {
    heading(
      "Experience",
    );

    for (
      const entry of experience
    ) {
      ensure(55);

      if (
        style === "timeline"
      ) {
        const dotX =
          left - 11;

        doc.setFillColor(
          accent[0],
          accent[1],
          accent[2],
        );

        doc.circle(
          dotX,
          y - 2,
          4,
          "F",
        );

        doc.setDrawColor(
          secondary[0],
          secondary[1],
          secondary[2],
        );

        doc.setLineWidth(
          0.8,
        );

        doc.line(
          dotX,
          y + 3,
          dotX,
          y + 58,
        );
      }

      if (entry.a) {
        write(
          entry.a,
          custom.bodySize + 1,
          custom.textColor,
          true,
          1,
        );
      }

      const meta = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join("  ·  ");

      if (meta) {
        write(
          meta,
          Math.max(
            8,
            custom.bodySize -
              0.5,
          ),
          secondary,
          false,
          2,
        );
      }

      if (entry.d) {
        write(
          entry.d,
          custom.bodySize,
          custom.textColor,
          false,
          8,
        );
      }
    }
  }

  /* =======================================================
     EDUCATION
  ======================================================= */

  const education =
    cv.education.filter(
      filled,
    );

  if (
    education.length
  ) {
    heading(
      "Education",
    );

    for (
      const entry of education
    ) {
      if (
        style === "academic"
      ) {
        doc.setFillColor(
          secondary[0],
          secondary[1],
          secondary[2],
        );

        doc.rect(
          left,
          y - 7,
          4,
          34,
          "F",
        );
      }

      if (entry.a) {
        write(
          entry.a,
          custom.bodySize + 1,
          custom.textColor,
          true,
          1,
        );
      }

      const meta = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join("  ·  ");

      if (meta) {
        write(
          meta,
          Math.max(
            8,
            custom.bodySize -
              0.5,
          ),
          secondary,
          false,
          2,
        );
      }

      if (entry.d) {
        write(
          entry.d,
          custom.bodySize,
          custom.textColor,
          false,
          7,
        );
      }
    }
  }

  /* =======================================================
     SKILLS
  ======================================================= */

  const skills =
    splitItems(
      cv.skills,
    );

  if (
    skills.length
  ) {
    heading(
      "Skills",
    );

    if (
      style === "creative" ||
      style === "designer"
    ) {
      write(
        skills.join(
          "   ◆   ",
        ),
        custom.bodySize,
        custom.textColor,
        false,
        5,
      );
    }

    else if (
      style === "student" ||
      style === "graduate"
    ) {
      for (
        const skill of skills
      ) {
        write(
          `• ${skill}`,
          custom.bodySize,
          custom.textColor,
          false,
          1,
        );
      }

      y += 4;
    }

    else {
      write(
        skills.join(
          "   •   ",
        ),
        custom.bodySize,
        custom.textColor,
        false,
        5,
      );
    }
  }

  /* =======================================================
     LANGUAGES
  ======================================================= */

  const languages =
    splitItems(
      cv.languages,
    );

  if (
    languages.length
  ) {
    heading(
      "Languages",
    );

    write(
      languages.join(
        "   •   ",
      ),
      custom.bodySize,
      custom.textColor,
      false,
      5,
    );
  }

  /* =======================================================
     REFERENCES
  ======================================================= */

  const references =
    cv.references.filter(
      filled,
    );

  if (
    references.length
  ) {
    heading(
      "References",
    );

    for (
      const entry of references
    ) {
      if (entry.a) {
        write(
          entry.a,
          custom.bodySize +
            0.5,
          custom.textColor,
          true,
          1,
        );
      }

      const meta = [
        entry.b,
        entry.c,
      ]
        .filter(Boolean)
        .join("  ·  ");

      if (meta) {
        write(
          meta,
          Math.max(
            8,
            custom.bodySize -
              0.5,
          ),
          secondary,
          false,
          5,
        );
      }

      if (entry.d) {
        write(
          entry.d,
          custom.bodySize,
          custom.textColor,
          false,
          5,
        );
      }
    }
  }

  /* =======================================================
     SPECIAL STYLE DETAILS
  ======================================================= */

  if (
    style === "international"
  ) {
    doc.setFillColor(
      secondary[0],
      secondary[1],
      secondary[2],
    );

    doc.roundedRect(
      left,
      112,
      width,
      28,
      4,
      4,
      "F",
    );
  }

  if (
    style === "compact"
  ) {
    doc.setDrawColor(
      accent[0],
      accent[1],
      accent[2],
    );

    doc.setLineWidth(
      0.5,
    );

    doc.line(
      left,
      90,
      W - right,
      90,
    );
  }

  /* =======================================================
     FOOTER
  ======================================================= */

  const pages =
    doc.getNumberOfPages();

  for (
    let i = 1;
    i <= pages;
    i++
  ) {
    doc.setPage(i);

    setText(
      [145, 145, 145],
      7,
      false,
    );

    doc.text(
      `Page ${i} of ${pages}`,
      W - margin,
      H - 18,
      {
        align: "right",
      },
    );

    if (
      style === "formal" &&
      i === 1
    ) {
      doc.setDrawColor(
        accent[0],
        accent[1],
        accent[2],
      );

      doc.line(
        26,
        H - 30,
        W - 26,
        H - 30,
      );
    }
  }

  /* =======================================================
     RETURN PDF
  ======================================================= */

  return doc.output(
    "blob",
  );
}
