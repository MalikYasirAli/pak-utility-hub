import { jsPDF } from "jspdf";

export type CvEntry = { id: string; a: string; b: string; c: string; d: string };
export type CvTemplate = "classic" | "modern" | "minimal";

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
});

const accents: Record<CvTemplate, [number, number, number]> = {
  classic: [40, 60, 90],
  modern: [21, 128, 96],
  minimal: [55, 55, 55],
};

export function cvToPdfBlob(cv: CvData): Blob {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 48;
  const maxW = pageW - margin * 2;
  const accent = accents[cv.template];
  let y = margin;

  const ensure = (needed: number) => {
    if (y + needed > pageH - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const text = (
    value: string,
    opts: { size?: number; style?: "normal" | "bold" | "italic"; color?: [number, number, number]; gap?: number } = {},
  ) => {
    const { size = 10, style = "normal", color = [30, 30, 30], gap = 4 } = opts;
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(value, maxW) as string[];
    for (const line of lines) {
      ensure(size + 4);
      doc.text(line, margin, y);
      y += size + 3;
    }
    y += gap;
  };

  const heading = (label: string) => {
    if (!label) return;
    ensure(34);
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11.5);
    doc.setTextColor(accent[0], accent[1], accent[2]);
    doc.text(label.toUpperCase(), margin, y);
    y += 6;
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(cv.template === "minimal" ? 0.4 : 1);
    doc.line(margin, y, pageW - margin, y);
    y += 14;
  };

  // Header
  if (cv.template === "modern") {
    doc.setFillColor(accent[0], accent[1], accent[2]);
    doc.rect(0, 0, pageW, 96, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text(cv.name || "Your Name", margin, 48);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    if (cv.title) doc.text(cv.title, margin, 68);
    const contact = [cv.phone, cv.email, cv.location, cv.website].filter(Boolean).join("  |  ");
    doc.setFontSize(9);
    if (contact) doc.text(contact, margin, 85);
    y = 128;
  } else {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(cv.template === "classic" ? 22 : 20);
    doc.setTextColor(accent[0], accent[1], accent[2]);
    doc.text(cv.name || "Your Name", margin, y);
    y += 22;
    if (cv.title) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      doc.setTextColor(80, 80, 80);
      doc.text(cv.title, margin, y);
      y += 16;
    }
    const contact = [cv.phone, cv.email, cv.location, cv.website].filter(Boolean).join("  |  ");
    if (contact) {
      doc.setFontSize(9);
      doc.setTextColor(90, 90, 90);
      const lines = doc.splitTextToSize(contact, maxW) as string[];
      for (const line of lines) {
        doc.text(line, margin, y);
        y += 12;
      }
    }
    y += 6;
    doc.setDrawColor(accent[0], accent[1], accent[2]);
    doc.setLineWidth(1);
    doc.line(margin, y, pageW - margin, y);
    y += 16;
  }

  if (cv.summary.trim()) {
    heading("Profile Summary");
    text(cv.summary.trim(), { size: 10 });
  }

  const entryBlock = (
    label: string,
    entries: CvEntry[],
    labels: { a: string; b: string; c: string },
  ) => {
    const filled = entries.filter((e) => e.a || e.b || e.c || e.d);
    if (filled.length === 0) return;
    heading(label);
    for (const e of filled) {
      if (e.a) text(e.a, { size: 11, style: "bold", gap: 0, color: [25, 25, 25] });
      const sub = [e.b, e.c].filter(Boolean).join(" · ");
      if (sub) text(sub, { size: 9.5, style: "italic", color: [95, 95, 95], gap: 1 });
      if (e.d) text(e.d, { size: 10, gap: 6 });
      else y += 6;
    }
    void labels;
  };

  entryBlock("Experience", cv.experience, { a: "Role", b: "Company", c: "Period" });
  entryBlock("Education", cv.education, { a: "Degree", b: "Institute", c: "Year" });

  const listBlock = (label: string, value: string) => {
    const items = value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (items.length === 0) return;
    heading(label);
    text(items.join("  •  "), { size: 10 });
  };

  listBlock("Skills", cv.skills);
  listBlock("Languages", cv.languages);

  const refs = cv.references.filter((e) => e.a || e.b || e.c);
  if (refs.length > 0) {
    heading("References");
    for (const r of refs) {
      if (r.a) text(r.a, { size: 10.5, style: "bold", gap: 0 });
      const sub = [r.b, r.c].filter(Boolean).join(" · ");
      if (sub) text(sub, { size: 9.5, color: [95, 95, 95], gap: 6 });
    }
  }

  return doc.output("blob");
}
