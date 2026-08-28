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
  photoShape: 'circle' | 'square' | 'rounded';
  photoPosition: 'header' | 'sidebar' | 'top-right' | 'none';
}[] = [
  { id: "professional-classic", label: "Professional Classic", photoShape: "circle", photoPosition: "header" },
  { id: "executive", label: "Executive Elite", photoShape: "circle", photoPosition: "header" },
  { id: "corporate", label: "Corporate Pro", photoShape: "square", photoPosition: "header" },
  { id: "modern-business", label: "Modern Business", photoShape: "rounded", photoPosition: "top-right" },
  { id: "clean-professional", label: "Clean Professional", photoShape: "circle", photoPosition: "header" },
  { id: "elegant", label: "Elegant", photoShape: "circle", photoPosition: "top-right" },
  { id: "minimal-professional", label: "Minimal Pro", photoShape: "square", photoPosition: "header" },
  { id: "two-column", label: "Two Column", photoShape: "square", photoPosition: "sidebar" },
  { id: "sidebar", label: "Professional Sidebar", photoShape: "circle", photoPosition: "sidebar" },
  { id: "modern-sidebar", label: "Modern Sidebar", photoShape: "rounded", photoPosition: "sidebar" },
  { id: "ats-friendly", label: "ATS Friendly", photoShape: "square", photoPosition: "none" },
  { id: "ats-professional", label: "ATS Professional", photoShape: "square", photoPosition: "none" },
  { id: "timeline", label: "Timeline", photoShape: "circle", photoPosition: "header" },
  { id: "academic", label: "Academic", photoShape: "square", photoPosition: "header" },
  { id: "student", label: "Student", photoShape: "circle", photoPosition: "header" },
  { id: "fresh-graduate", label: "Fresh Graduate", photoShape: "circle", photoPosition: "header" },
  { id: "creative", label: "Creative", photoShape: "circle", photoPosition: "header" },
  { id: "designer", label: "Designer", photoShape: "square", photoPosition: "header" },
  { id: "photo-professional", label: "Photo Professional", photoShape: "circle", photoPosition: "header" },
  { id: "international", label: "International", photoShape: "rounded", photoPosition: "header" },
  { id: "compact", label: "Compact", photoShape: "square", photoPosition: "header" },
  { id: "bold-header", label: "Bold Header", photoShape: "circle", photoPosition: "header" },
  { id: "formal", label: "Formal", photoShape: "square", photoPosition: "header" },
  { id: "premium", label: "Premium", photoShape: "circle", photoPosition: "header" },
  { id: "modern-executive", label: "Modern Executive", photoShape: "rounded", photoPosition: "top-right" },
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
  autoAdjust: boolean;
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
  autoAdjust: true,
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
   PHOTO MANAGER
========================================================= */

class PhotoManager {
  private photoData: string | null = null;
  private photoRendered: boolean = false;

  setPhoto(photo: string): void {
    this.photoData = photo;
    this.photoRendered = false;
  }

  hasPhoto(): boolean {
    return !!this.photoData && this.photoData.trim().length > 0;
  }

  isRendered(): boolean {
    return this.photoRendered;
  }

  reset(): void {
    this.photoRendered = false;
  }

  getImageFormat(photo: string): "JPEG" | "PNG" | "WEBP" {
    const value = photo.toLowerCase();
    if (value.startsWith("data:image/png") || value.includes(".png")) return "PNG";
    if (value.startsWith("data:image/webp") || value.includes(".webp")) return "WEBP";
    return "JPEG";
  }

  renderPhoto(
    doc: jsPDF,
    x: number,
    y: number,
    size: number,
    shape: "circle" | "square" | "rounded" = "circle"
  ): boolean {
    if (this.photoRendered || !this.hasPhoto()) {
      return false;
    }

    try {
      const format = this.getImageFormat(this.photoData!);
      
      doc.addImage(
        this.photoData!,
        format,
        x,
        y,
        size,
        size,
        undefined,
        "FAST"
      );

      if (shape === "circle") {
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.8);
        doc.ellipse(x + size / 2, y + size / 2, size / 2, size / 2);
      } else if (shape === "rounded") {
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.8);
        doc.roundedRect(x, y, size, size, 8, 8);
      } else {
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.8);
        doc.rect(x, y, size, size);
      }

      this.photoRendered = true;
      return true;
    } catch (error) {
      console.warn("Photo render failed:", error);
      return false;
    }
  }

  getTemplatePhotoConfig(templateId: CvProfessionalTemplate): {
    shape: 'circle' | 'square' | 'rounded';
    position: 'header' | 'sidebar' | 'top-right' | 'none';
    size: number;
  } {
    const template = professionalTemplates.find(t => t.id === templateId);
    if (!template) {
      return { shape: 'circle', position: 'header', size: 60 };
    }

    const sizeMap: Record<string, number> = {
      'header': 60,
      'sidebar': 70,
      'top-right': 55,
      'none': 0
    };

    return {
      shape: template.photoShape,
      position: template.photoPosition,
      size: sizeMap[template.photoPosition] || 60
    };
  }
}

const photoManager = new PhotoManager();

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
  photoConfig: {
    position: 'header' | 'sidebar' | 'top-right' | 'none';
    shape: 'circle' | 'square' | 'rounded';
    size: number;
  };
  layout: {
    headerHeight: number;
    sidebarWidth?: number;
    columns: 'single' | 'two' | 'three';
    spacing: 'compact' | 'normal' | 'spacious';
  };
};

const designs: Record<CvProfessionalTemplate, Design> = {
  "professional-classic": {
    accent: [38, 62, 94],
    secondary: [90, 100, 112],
    style: "classic",
    photoConfig: { position: 'header', shape: 'circle', size: 60 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  executive: {
    accent: [29, 39, 62],
    secondary: [150, 125, 75],
    style: "executive",
    photoConfig: { position: 'header', shape: 'circle', size: 75 },
    layout: { headerHeight: 132, columns: 'single', spacing: 'normal' }
  },
  corporate: {
    accent: [25, 82, 135],
    secondary: [224, 235, 244],
    style: "corporate",
    photoConfig: { position: 'header', shape: 'square', size: 55 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  "modern-business": {
    accent: [12, 122, 148],
    secondary: [225, 245, 247],
    style: "modern",
    photoConfig: { position: 'top-right', shape: 'rounded', size: 55 },
    layout: { headerHeight: 100, columns: 'two', spacing: 'normal' }
  },
  "clean-professional": {
    accent: [45, 88, 108],
    secondary: [225, 231, 235],
    style: "clean",
    photoConfig: { position: 'header', shape: 'circle', size: 55 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  elegant: {
    accent: [106, 65, 91],
    secondary: [235, 224, 232],
    style: "elegant",
    photoConfig: { position: 'top-right', shape: 'circle', size: 55 },
    layout: { headerHeight: 100, columns: 'single', spacing: 'spacious' }
  },
  "minimal-professional": {
    accent: [58, 58, 58],
    secondary: [125, 125, 125],
    style: "minimal",
    photoConfig: { position: 'header', shape: 'square', size: 50 },
    layout: { headerHeight: 70, columns: 'single', spacing: 'compact' }
  },
  "two-column": {
    accent: [43, 82, 118],
    secondary: [229, 237, 244],
    style: "columns",
    photoConfig: { position: 'sidebar', shape: 'square', size: 70 },
    layout: { headerHeight: 60, sidebarWidth: 155, columns: 'two', spacing: 'normal' }
  },
  sidebar: {
    accent: [32, 76, 104],
    secondary: [225, 235, 241],
    style: "sidebar",
    photoConfig: { position: 'sidebar', shape: 'circle', size: 70 },
    layout: { headerHeight: 60, sidebarWidth: 170, columns: 'single', spacing: 'normal' }
  },
  "modern-sidebar": {
    accent: [11, 124, 122],
    secondary: [220, 242, 239],
    style: "sidebar-light",
    photoConfig: { position: 'sidebar', shape: 'rounded', size: 65 },
    layout: { headerHeight: 60, sidebarWidth: 165, columns: 'single', spacing: 'normal' }
  },
  "ats-friendly": {
    accent: [48, 55, 64],
    secondary: [110, 110, 110],
    style: "ats",
    photoConfig: { position: 'none', shape: 'square', size: 0 },
    layout: { headerHeight: 70, columns: 'single', spacing: 'normal' }
  },
  "ats-professional": {
    accent: [32, 68, 98],
    secondary: [105, 110, 116],
    style: "ats",
    photoConfig: { position: 'none', shape: 'square', size: 0 },
    layout: { headerHeight: 70, columns: 'two', spacing: 'normal' }
  },
  timeline: {
    accent: [45, 91, 121],
    secondary: [218, 229, 238],
    style: "timeline",
    photoConfig: { position: 'header', shape: 'circle', size: 55 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  academic: {
    accent: [63, 67, 91],
    secondary: [105, 105, 115],
    style: "academic",
    photoConfig: { position: 'header', shape: 'square', size: 55 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  student: {
    accent: [38, 103, 136],
    secondary: [225, 239, 246],
    style: "student",
    photoConfig: { position: 'header', shape: 'circle', size: 55 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  "fresh-graduate": {
    accent: [23, 135, 143],
    secondary: [220, 243, 243],
    style: "graduate",
    photoConfig: { position: 'header', shape: 'circle', size: 55 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  creative: {
    accent: [139, 67, 89],
    secondary: [247, 225, 232],
    style: "creative",
    photoConfig: { position: 'header', shape: 'circle', size: 60 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  designer: {
    accent: [101, 60, 126],
    secondary: [235, 222, 243],
    style: "designer",
    photoConfig: { position: 'header', shape: 'square', size: 55 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  "photo-professional": {
    accent: [42, 76, 103],
    secondary: [225, 234, 241],
    style: "photo",
    photoConfig: { position: 'header', shape: 'circle', size: 78 },
    layout: { headerHeight: 120, columns: 'single', spacing: 'normal' }
  },
  international: {
    accent: [28, 91, 101],
    secondary: [222, 239, 241],
    style: "international",
    photoConfig: { position: 'header', shape: 'rounded', size: 55 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  compact: {
    accent: [62, 73, 84],
    secondary: [225, 228, 231],
    style: "compact",
    photoConfig: { position: 'header', shape: 'square', size: 45 },
    layout: { headerHeight: 60, columns: 'two', spacing: 'compact' }
  },
  "bold-header": {
    accent: [25, 70, 111],
    secondary: [218, 230, 240],
    style: "bold",
    photoConfig: { position: 'header', shape: 'circle', size: 65 },
    layout: { headerHeight: 120, columns: 'single', spacing: 'normal' }
  },
  formal: {
    accent: [48, 52, 62],
    secondary: [120, 120, 120],
    style: "formal",
    photoConfig: { position: 'header', shape: 'square', size: 55 },
    layout: { headerHeight: 80, columns: 'single', spacing: 'normal' }
  },
  premium: {
    accent: [111, 82, 42],
    secondary: [241, 233, 216],
    style: "premium",
    photoConfig: { position: 'header', shape: 'circle', size: 60 },
    layout: { headerHeight: 100, columns: 'single', spacing: 'spacious' }
  },
  "modern-executive": {
    accent: [28, 79, 108],
    secondary: [222, 235, 242],
    style: "modern-executive",
    photoConfig: { position: 'top-right', shape: 'rounded', size: 55 },
    layout: { headerHeight: 100, columns: 'two', spacing: 'normal' }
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
   CONTENT AUTO-ADJUSTMENT
========================================================= */

function calculateContentSize(
  cv: CvData,
  custom: CvCustomization,
  style: string,
  width: number,
  layout: Design['layout']
): { totalHeight: number; suggestedBodySize: number; suggestedNameSize: number; suggestedHeadingSize: number } {
  let totalHeight = 0;
  const baseFontSize = custom.bodySize;
  const pageHeight = 841.89; // A4 height in points
  const margin = 44;
  const availableHeight = pageHeight - (margin * 2) - 50; // Leave footer space
  
  // Helper to estimate text height
  const estimateTextHeight = (text: string, fontSize: number, maxWidth: number): number => {
    if (!text) return 0;
    const avgCharsPerLine = Math.floor(maxWidth / (fontSize * 0.6));
    const lines = Math.ceil(text.length / avgCharsPerLine);
    return lines * (fontSize + 3);
  };

  // Header height
  const headerHeight = layout.headerHeight || 80;
  totalHeight += headerHeight;

  // Name
  totalHeight += custom.nameSize + 10;
  
  // Title
  if (cv.title) {
    totalHeight += 14;
  }
  
  // Contact
  const contact = [cv.phone, cv.email, cv.location, cv.website].filter(Boolean).join("  •  ");
  if (contact) {
    totalHeight += 12;
  }

  // Separator line
  totalHeight += 10;

  // Summary
  if (cv.summary) {
    totalHeight += 20;
    totalHeight += estimateTextHeight(cv.summary, baseFontSize, width);
    totalHeight += 8;
  }

  // Experience
  const experience = cv.experience.filter(filled);
  for (const entry of experience) {
    totalHeight += 20;
    if (entry.a) totalHeight += estimateTextHeight(entry.a, baseFontSize + 1, width) + 4;
    const meta = [entry.b, entry.c].filter(Boolean).join("  ·  ");
    if (meta) totalHeight += 12;
    if (entry.d) totalHeight += estimateTextHeight(entry.d, baseFontSize, width) + 8;
    totalHeight += 6;
  }

  // Education
  const education = cv.education.filter(filled);
  for (const entry of education) {
    totalHeight += 20;
    if (entry.a) totalHeight += estimateTextHeight(entry.a, baseFontSize + 1, width) + 4;
    const meta = [entry.b, entry.c].filter(Boolean).join("  ·  ");
    if (meta) totalHeight += 12;
    if (entry.d) totalHeight += estimateTextHeight(entry.d, baseFontSize, width) + 8;
    totalHeight += 6;
  }

  // Skills
  const skills = splitItems(cv.skills);
  if (skills.length) {
    totalHeight += 20;
    totalHeight += estimateTextHeight(skills.join("   •   "), baseFontSize, width);
    totalHeight += 8;
  }

  // Languages
  const languages = splitItems(cv.languages);
  if (languages.length) {
    totalHeight += 20;
    totalHeight += estimateTextHeight(languages.join("   •   "), baseFontSize, width);
    totalHeight += 8;
  }

  // References
  const references = cv.references.filter(filled);
  for (const entry of references) {
    totalHeight += 20;
    if (entry.a) totalHeight += estimateTextHeight(entry.a, baseFontSize + 0.5, width) + 4;
    const meta = [entry.b, entry.c].filter(Boolean).join("  ·  ");
    if (meta) totalHeight += 12;
    if (entry.d) totalHeight += estimateTextHeight(entry.d, baseFontSize, width) + 8;
    totalHeight += 6;
  }

  totalHeight += 30; // Footer

  // Calculate suggested font sizes
  let suggestedBodySize = baseFontSize;
  let suggestedNameSize = custom.nameSize;
  let suggestedHeadingSize = custom.headingSize;

  if (custom.autoAdjust && totalHeight > availableHeight) {
    const ratio = availableHeight / totalHeight;
    suggestedBodySize = Math.max(7, baseFontSize * Math.min(ratio, 1));
    suggestedNameSize = Math.max(16, custom.nameSize * Math.min(ratio, 1));
    suggestedHeadingSize = Math.max(8, custom.headingSize * Math.min(ratio, 1));
  }

  return { totalHeight, suggestedBodySize, suggestedNameSize, suggestedHeadingSize };
}

/* =========================================================
   CV TO PDF
========================================================= */

export function cvToPdfBlob(
  cv: CvData,
): Blob {
  photoManager.reset();
  
  if (cv.photo) {
    photoManager.setPhoto(cv.photo);
  }

  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
    compress: true,
  });

  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();

  const custom = getCustomization(cv);
  const template = designs[cv.template as CvProfessionalTemplate] ?? designs["professional-classic"];
  const accent = template.accent;
  const secondary = template.secondary;
  const style = template.style;
  const photoConfig = template.photoConfig;
  const layout = template.layout;

  const margin = style === "compact" ? 32 : style === "formal" ? 48 : 44;
  let y = margin;

  const sidebar = style === "sidebar" || style === "sidebar-light" || style === "columns";
  const sideW = layout.sidebarWidth || 170;
  const left = sidebar ? sideW + 28 : margin;
  const right = margin;
  const width = W - left - right;

  // Auto-adjust font sizes
  const { suggestedBodySize, suggestedNameSize, suggestedHeadingSize } = calculateContentSize(
    cv, custom, style, width, layout
  );

  const bodySize = suggestedBodySize;
  const nameSize = suggestedNameSize;
  const headingSize = suggestedHeadingSize;

  const align = custom.textAlign === "center" ? "center" : custom.textAlign === "right" ? "right" : "left";
  const textX = align === "center" ? left + width / 2 : align === "right" ? W - right : left;

  /* =======================================================
     TEXT HELPER
  ======================================================= */

  const setText = (
    color: [number, number, number],
    size: number,
    bold = false,
  ) => {
    doc.setTextColor(color[0], color[1], color[2]);
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
  };

  const background = () => {
    doc.setFillColor(custom.pageColor[0], custom.pageColor[1], custom.pageColor[2]);
    doc.rect(0, 0, W, H, "F");
  };

  const drawSidebar = () => {
    if (!sidebar) return;
    doc.setFillColor(accent[0], accent[1], accent[2]);
    doc.rect(0, 0, sideW, H, "F");
  };

  const newPage = () => {
    doc.addPage();
    background();
    drawSidebar();
    y = margin;
  };

  const ensure = (needed: number) => {
    if (y + needed > H - 38) {
      newPage();
    }
  };

  const write = (
    value: string,
    size = bodySize,
    color = custom.textColor,
    bold = false,
    gap = 4,
    maxWidth = width,
  ) => {
    if (!value || !value.trim()) return;

    setText(color, size, bold);
    const lines = doc.splitTextToSize(value.trim(), maxWidth) as string[];

    for (const line of lines) {
      ensure(size + 8);
      doc.text(line, textX + custom.offsetX, y + custom.offsetY, { align });
      y += size + 3;
    }
    y += gap;
  };

  const heading = (title: string) => {
    ensure(34);
    y += style === "compact" ? 4 : 9;
    setText(custom.headingColor ?? accent, headingSize, true);
    doc.text(title.toUpperCase(), textX + custom.offsetX, y + custom.offsetY, { align });
    y += 6;
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(style === "minimal" || style === "ats" ? 0.5 : 0.9);
    doc.line(left, y, W - right, y);
    y += style === "compact" ? 9 : 13;
  };

  /* =======================================================
     RENDER PHOTO
  ======================================================= */

  const renderPhotoIfNeeded = (
    position: 'header' | 'sidebar' | 'top-right' | 'none',
    posX: number,
    posY: number,
    size: number,
    shape: 'circle' | 'square' | 'rounded'
  ): boolean => {
    if (position === 'none' || photoManager.isRendered()) {
      return false;
    }
    
    const config = photoManager.getTemplatePhotoConfig(cv.template as CvProfessionalTemplate);
    if (config.position !== position) {
      return false;
    }

    return photoManager.renderPhoto(doc, posX, posY, size, shape);
  };

  /* =======================================================
     START PAGE
  ======================================================= */

  background();
  drawSidebar();

  /* =======================================================
     SIDEBAR PHOTO
  ======================================================= */

  if (sidebar) {
    const photoSize = 70;
    const photoX = (sideW - photoSize) / 2;
    const photoY = 28;

    const rendered = renderPhotoIfNeeded(
      'sidebar',
      photoX,
      photoY,
      photoSize,
      'circle'
    );

    if (rendered) {
      y = photoY + photoSize + 18;
    } else if (!cv.photo) {
      setText([255, 255, 255], 18, true);
      const initials = cv.name
        .split(/\s+/)
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "CV";
      doc.text(initials, sideW / 2, 70, { align: "center" });
      y = 98;
    } else {
      y = 98;
    }
  }

  /* =======================================================
     DECORATIVE DESIGNS
  ======================================================= */

  if (style === "formal") {
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(0.8);
    doc.rect(17, 17, W - 34, H - 34);
  }

  if (style === "corporate") {
    doc.setFillColor(accent[0], accent[1], accent[2]);
    doc.rect(0, 0, 9, H, "F");
  }

  if (style === "creative") {
    doc.setFillColor(accent[0], accent[1], accent[2]);
    doc.circle(W - 34, 32, 17, "F");
    doc.circle(W - 72, 32, 8, "F");
  }

  if (style === "designer") {
    doc.setFillColor(accent[0], accent[1], accent[2]);
    doc.rect(W - 55, 0, 55, H, "F");
  }

  if (style === "premium") {
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(2);
    doc.line(margin, 26, W - margin, 26);
  }

  /* =======================================================
     CONTACT
  ======================================================= */

  const contact = [cv.phone, cv.email, cv.location, cv.website]
    .filter(Boolean)
    .join("  •  ");

  /* =======================================================
     SIDEBAR TEMPLATES
  ======================================================= */

  if (style === "sidebar" || style === "sidebar-light" || style === "columns") {
    setText([255, 255, 255], 18, true);
    const sideNameLines = doc.splitTextToSize(cv.name || "Your Name", sideW - 40);
    doc.text(sideNameLines, 22, y);
    let sy = y + sideNameLines.length * 20;

    if (cv.title) {
      setText([240, 245, 248], 9);
      const lines = doc.splitTextToSize(cv.title, sideW - 40);
      doc.text(lines, 22, sy);
      sy += lines.length * 11 + 22;
    } else {
      sy += 20;
    }

    if (contact) {
      setText([235, 242, 246], 8);
      const lines = doc.splitTextToSize(contact.replace(/  •  /g, "\n"), sideW - 38);
      doc.text(lines, 22, sy);
      sy += lines.length * 10 + 20;
    }

    const sideSkills = splitItems(cv.skills);
    if (sideSkills.length) {
      setText([255, 255, 255], 9, true);
      doc.text("SKILLS", 22, sy);
      sy += 15;
      setText([240, 245, 248], 8);
      for (const skill of sideSkills.slice(0, 9)) {
        const lines = doc.splitTextToSize(`• ${skill}`, sideW - 32);
        doc.text(lines, 22, sy);
        sy += lines.length * 10 + 4;
      }
    }

    y = 48;
    setText(accent, nameSize, true);
    doc.text(cv.name || "Your Name", textX + custom.offsetX, y + custom.offsetY, { align });
    y += 25;

    if (cv.title) {
      write(cv.title, 11, secondary, false, 3);
    }
    if (contact) {
      write(contact, 8.5, [95, 95, 95], false, 7);
    }
  }

  /* =======================================================
     EXECUTIVE / BOLD HEADER
  ======================================================= */

  else if (style === "bold" || style === "executive") {
    doc.setFillColor(accent[0], accent[1], accent[2]);
    const headerH = layout.headerHeight || 120;
    doc.rect(0, 0, W, headerH, "F");

    const photoSize = style === "executive" ? 75 : 65;
    const photoX = W - margin - photoSize - 10;
    const photoY = (headerH - photoSize) / 2;
    renderPhotoIfNeeded('header', photoX, photoY, photoSize, 'circle');

    setText([255, 255, 255], nameSize + (style === "executive" ? 3 : 0), true);
    doc.text(cv.name || "Your Name", textX, 50, { align });

    if (cv.title) {
      setText([238, 244, 248], 12);
      doc.text(cv.title, textX, 74, { align });
    }

    if (contact) {
      setText([230, 238, 243], 8.5);
      doc.text(contact, textX, 98, { align, maxWidth: W - 90 });
    }

    y = headerH + 28;
  }

  /* =======================================================
     PHOTO PROFESSIONAL
  ======================================================= */

  else if (style === "photo") {
    const photoSize = 78;
    const photoX = W - margin - photoSize;
    const photoY = 30;

    setText(accent, nameSize + 2, true);
    doc.text(cv.name || "Your Name", left, 58);

    if (cv.title) {
      setText(secondary, 11);
      doc.text(cv.title, left, 82);
    }

    if (contact) {
      setText([100, 100, 100], 8.5);
      const contactLines = doc.splitTextToSize(contact, width - 100);
      doc.text(contactLines, left, 102);
    }

    const rendered = renderPhotoIfNeeded('header', photoX, photoY, photoSize, 'circle');
    
    if (!rendered && !cv.photo) {
      doc.setDrawColor(accent[0], accent[1], accent[2]);
      doc.setLineWidth(1);
      doc.circle(photoX + photoSize / 2, photoY + photoSize / 2, photoSize / 2);
      setText(accent, 7, true);
      doc.text("PHOTO", photoX + photoSize / 2, photoY + photoSize / 2 + 3, { align: "center" });
    }

    y = 132;
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(1);
    doc.line(left, y, W - right, y);
    y += 18;
  }

  /* =======================================================
     MODERN TEMPLATES
  ======================================================= */

  else if (style === "modern" || style === "modern-executive") {
    setText(accent, nameSize + 2, true);
    doc.text(cv.name || "Your Name", textX + custom.offsetX, y + custom.offsetY, { align });
    y += 25;

    if (cv.title) {
      write(cv.title, 11, [90, 95, 100], false, 2);
    }
    if (contact) {
      write(contact, 8.5, [100, 100, 100], false, 5);
    }

    const photoSize = 60;
    if (photoConfig.position === 'top-right') {
      const photoX = align === "left" ? W - margin - photoSize : align === "center" ? (W - photoSize) / 2 : margin;
      const photoY = margin;
      renderPhotoIfNeeded('top-right', photoX, photoY, photoSize, photoConfig.shape);
    } else {
      const photoX = align === "left" ? W - margin - photoSize : align === "center" ? (W - photoSize) / 2 : margin;
      const photoY = margin;
      renderPhotoIfNeeded('header', photoX, photoY, photoSize, photoConfig.shape);
    }

    doc.setFillColor(accent[0], accent[1], accent[2]);
    if (style === "modern-executive") {
      doc.roundedRect(left, y, width, 5, 2.5, 2.5, "F");
    } else {
      doc.rect(left, y, width, 3, "F");
    }
    y += 19;
  }

  /* =======================================================
     PREMIUM / ELEGANT
  ======================================================= */

  else if (style === "premium" || style === "elegant") {
    setText(accent, nameSize + 3, true);
    doc.text(cv.name || "Your Name", textX + custom.offsetX, y + 8 + custom.offsetY, { align });
    y += 35;

    if (cv.title) {
      write(cv.title, 11, [90, 90, 90], false, 2);
    }
    if (contact) {
      write(contact, 8.5, [105, 105, 105], false, 7);
    }

    const photoSize = 60;
    const photoX = W - right - photoSize;
    const photoY = margin;
    renderPhotoIfNeeded('top-right', photoX, photoY, photoSize, 'circle');

    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(style === "premium" ? 1.5 : 0.8);
    doc.line(left, y, W - right, y);
    y += 17;
  }

  /* =======================================================
     NORMAL TEMPLATES
  ======================================================= */

  else {
    setText(accent, nameSize, true);
    doc.text(cv.name || "Your Name", textX + custom.offsetX, y + custom.offsetY, { align });
    y += 25;

    if (cv.title) {
      write(cv.title, 11, [95, 95, 95], false, 2);
    }
    if (contact) {
      write(contact, 8.5, [100, 100, 100], false, 5);
    }

    if (photoConfig.position === 'header' || photoConfig.position === 'top-right') {
      const photoSize = photoConfig.size || 60;
      const photoX = align === "left" ? W - margin - photoSize : align === "center" ? (W - photoSize) / 2 : margin;
      const photoY = margin;
      renderPhotoIfNeeded(photoConfig.position, photoX, photoY, photoSize, photoConfig.shape);
    }

    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(style === "minimal" || style === "ats" ? 0.5 : 1);
    doc.line(left, y, W - right, y);
    y += 18;
  }

  /* =======================================================
     PROFILE SUMMARY
  ======================================================= */

  if (cv.summary && cv.summary.trim()) {
    heading("Profile Summary");
    write(cv.summary, bodySize, custom.textColor, false, 6);
  }

  /* =======================================================
     EXPERIENCE
  ======================================================= */

  const experience = cv.experience.filter(filled);
  if (experience.length) {
    heading("Experience");
    for (const entry of experience) {
      ensure(55);

      if (style === "timeline") {
        const dotX = left - 11;
        doc.setFillColor(accent[0], accent[1], accent[2]);
        doc.circle(dotX, y - 2, 4, "F");
        doc.setDrawColor(secondary[0], secondary[1], secondary[2]);
        doc.setLineWidth(0.8);
        doc.line(dotX, y + 3, dotX, y + 58);
      }

      if (entry.a) {
        write(entry.a, bodySize + 1, custom.textColor, true, 1);
      }

      const meta = [entry.b, entry.c].filter(Boolean).join("  ·  ");
      if (meta) {
        write(meta, Math.max(8, bodySize - 0.5), secondary, false, 2);
      }

      if (entry.d) {
        write(entry.d, bodySize, custom.textColor, false, 8);
      }
    }
  }

  /* =======================================================
     EDUCATION
  ======================================================= */

  const education = cv.education.filter(filled);
  if (education.length) {
    heading("Education");
    for (const entry of education) {
      if (style === "academic") {
        doc.setFillColor(secondary[0], secondary[1], secondary[2]);
        doc.rect(left, y - 7, 4, 34, "F");
      }

      if (entry.a) {
        write(entry.a, bodySize + 1, custom.textColor, true, 1);
      }

      const meta = [entry.b, entry.c].filter(Boolean).join("  ·  ");
      if (meta) {
        write(meta, Math.max(8, bodySize - 0.5), secondary, false, 2);
      }

      if (entry.d) {
        write(entry.d, bodySize, custom.textColor, false, 7);
      }
    }
  }

  /* =======================================================
     SKILLS
  ======================================================= */

  const skills = splitItems(cv.skills);
  if (skills.length) {
    heading("Skills");

    if (style === "creative" || style === "designer") {
      write(skills.join("   ◆   "), bodySize, custom.textColor, false, 5);
    } else if (style === "student" || style === "graduate") {
      for (const skill of skills) {
        write(`• ${skill}`, bodySize, custom.textColor, false, 1);
      }
      y += 4;
    } else {
      write(skills.join("   •   "), bodySize, custom.textColor, false, 5);
    }
  }

  /* =======================================================
     LANGUAGES
  ======================================================= */

  const languages = splitItems(cv.languages);
  if (languages.length) {
    heading("Languages");
    write(languages.join("   •   "), bodySize, custom.textColor, false, 5);
  }

  /* =======================================================
     REFERENCES
  ======================================================= */

  const references = cv.references.filter(filled);
  if (references.length) {
    heading("References");
    for (const entry of references) {
      if (entry.a) {
        write(entry.a, bodySize + 0.5, custom.textColor, true, 1);
      }
      const meta = [entry.b, entry.c].filter(Boolean).join("  ·  ");
      if (meta) {
        write(meta, Math.max(8, bodySize - 0.5), secondary, false, 5);
      }
      if (entry.d) {
        write(entry.d, bodySize, custom.textColor, false, 5);
      }
    }
  }

  /* =======================================================
     SPECIAL STYLE DETAILS
  ======================================================= */

  if (style === "international") {
    doc.setFillColor(secondary[0], secondary[1], secondary[2]);
    doc.roundedRect(left, 112, width, 28, 4, 4, "F");
  }

  if (style === "compact") {
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(0.5);
    doc.line(left, 90, W - right, 90);
  }

  /* =======================================================
     FOOTER
  ======================================================= */

  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    setText([145, 145, 145], 7, false);
    doc.text(`Page ${i} of ${pages}`, W - margin, H - 18, { align: "right" });

    if (style === "formal" && i === 1) {
      doc.setDrawColor(accent[0], accent[1], accent[2]);
      doc.line(26, H - 30, W - 26, H - 30);
    }
  }

  return doc.output("blob");
}
