import { jsPDF } from "jspdf";

export type LoadedImage = {
  id: string;
  name: string;
  dataUrl: string;
  width: number;
  height: number;
};

export function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load image"));
    img.src = src;
  });
}

export async function fileToLoadedImage(file: File): Promise<LoadedImage> {
  const dataUrl = await readFileAsDataURL(file);
  const img = await loadImageElement(dataUrl);
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    dataUrl,
    width: img.naturalWidth,
    height: img.naturalHeight,
  };
}

/** Redraw an image on a canvas with optional max dimension + JPEG quality. */
export async function recompressDataUrl(
  dataUrl: string,
  opts: { maxDimension?: number; quality?: number } = {},
): Promise<{ dataUrl: string; width: number; height: number }> {
  const { maxDimension = 2000, quality = 0.7 } = opts;
  const img = await loadImageElement(dataUrl);
  let { naturalWidth: w, naturalHeight: h } = img;
  const scale = Math.min(1, maxDimension / Math.max(w, h));
  w = Math.max(1, Math.round(w * scale));
  h = Math.max(1, Math.round(h * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported in this browser");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  return { dataUrl: canvas.toDataURL("image/jpeg", quality), width: w, height: h };
}

export function dataUrlToBlob(dataUrl: string): Blob {
  const [head = "", body = ""] = dataUrl.split(",");
  const mime = head.match(/:(.*?);/)?.[1] ?? "application/octet-stream";
  const bin = atob(body);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

/** Build a PDF (A4 pages, image centered & fitted) from images. */
export async function imagesToPdfBlob(
  images: { dataUrl: string; width: number; height: number }[],
  opts: { compress?: boolean } = {},
): Promise<Blob> {
  if (images.length === 0) throw new Error("Add at least one image");
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 18;

  for (let i = 0; i < images.length; i++) {
    const source = images[i]!;
    const prepared = opts.compress
      ? await recompressDataUrl(source.dataUrl, { maxDimension: 1400, quality: 0.6 })
      : await recompressDataUrl(source.dataUrl, { maxDimension: 2400, quality: 0.92 });
    const ratio = Math.min(
      (pageW - margin * 2) / prepared.width,
      (pageH - margin * 2) / prepared.height,
    );
    const w = prepared.width * ratio;
    const h = prepared.height * ratio;
    if (i > 0) doc.addPage();
    doc.addImage(prepared.dataUrl, "JPEG", (pageW - w) / 2, (pageH - h) / 2, w, h, undefined, "FAST");
  }
  return doc.output("blob");
}

export async function getPdfjs() {
  const pdfjs = await import("pdfjs-dist");
  const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  return pdfjs;
}

/** Render every page of a PDF to JPEG data URLs. */
export async function pdfToImages(file: File, scale = 1.8): Promise<string[]> {
  const pdfjs = await getPdfjs();
  const data = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data }).promise;
  const out: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas not supported in this browser");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvas, canvasContext: ctx, viewport }).promise;
    out.push(canvas.toDataURL("image/jpeg", 0.85));
  }
  doc.cleanup();
  return out;
}
