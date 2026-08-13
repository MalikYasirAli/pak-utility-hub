import { canonical } from "@/lib/site";
import { ToolContent, faqJsonLd } from "@/components/ToolContent";
import { toolContent } from "@/lib/tool-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Download, FileImage, Loader2 } from "lucide-react";
import { PDFDocument } from "pdf-lib";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { useSettings } from "@/lib/settings";
import { dataUrlToBlob, imagesToPdfBlob, loadImageElement, pdfToImages } from "@/lib/media";
import { downloadBlob, formatBytes, saveFile } from "@/lib/storage";

export const Route = createFileRoute("/pdf-tools")({
  head: () => ({
    meta: [
      { title: "PDF Tools — Merge, Split & Compress" },
      {
        name: "description",
        content:
          "Merge PDFs, split pages, compress file size and convert PDF pages to images — all free and offline in your browser.",
      },
      { property: "og:title", content: "PDF Tools — Pak Utility Tools" },
      { property: "og:description", content: "Merge, split, compress and convert PDFs for free." },
      { property: "og:url", content: canonical("/pdf-tools") },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(faqJsonLd(toolContent.pdfTools.faqs)),
      },
    ],
    links: [{ rel: "canonical", href: canonical("/pdf-tools") }],
  }),
  component: PdfToolsPage,
});

function PdfToolsPage() {
  const { t } = useSettings();

  return (
    <AppShell title={t("pdfTools")} showBack>
      <Tabs defaultValue="merge">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="merge">Merge</TabsTrigger>
          <TabsTrigger value="split">Split</TabsTrigger>
          <TabsTrigger value="compress">Compress</TabsTrigger>
          <TabsTrigger value="images">To images</TabsTrigger>
        </TabsList>

        <TabsContent value="merge" className="mt-4">
          <MergeTool />
        </TabsContent>
        <TabsContent value="split" className="mt-4">
          <SplitTool />
        </TabsContent>
        <TabsContent value="compress" className="mt-4">
          <CompressTool />
        </TabsContent>
        <TabsContent value="images" className="mt-4">
          <ToImagesTool />
        </TabsContent>
      </Tabs>

      <Link
        to="/image-to-pdf"
        className="mt-6 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 font-semibold shadow-[var(--shadow-soft)]"
      >
        <FileImage className="size-5 text-primary" /> Images to PDF
      </Link>
      <ToolContent
        intro={toolContent.pdfTools.intro}
        steps={toolContent.pdfTools.steps}
        faqs={toolContent.pdfTools.faqs}
      />
    </AppShell>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return <div className="space-y-4 rounded-2xl border border-border bg-card p-4">{children}</div>;
}

function MergeTool() {
  const ref = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);

  const merge = async () => {
    if (files.length < 2) {
      toast.error("Select at least two PDF files");
      return;
    }
    setBusy(true);
    try {
      const out = await PDFDocument.create();
      for (const f of files) {
        const src = await PDFDocument.load(await f.arrayBuffer());
        const pages = await out.copyPages(src, src.getPageIndices());
        pages.forEach((p) => out.addPage(p));
      }
      const bytes = await out.save();
      const blob = new Blob([bytes as unknown as ArrayBuffer], { type: "application/pdf" });
      const name = "merged.pdf";
      await saveFile(blob, { name, kind: "pdf" });
      downloadBlob(blob, name);
      toast.success(`Merged ${files.length} PDFs (${formatBytes(blob.size)})`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not merge these PDFs");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel>
      <input
        ref={ref}
        type="file"
        accept="application/pdf"
        multiple
        hidden
        onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
      />
      <Button className="w-full" variant="secondary" onClick={() => ref.current?.click()}>
        Select PDF files
      </Button>
      {files.length > 0 && (
        <ul className="space-y-1 text-sm text-muted-foreground">
          {files.map((f, i) => (
            <li key={f.name + i} className="truncate">
              {i + 1}. {f.name} ({formatBytes(f.size)})
            </li>
          ))}
        </ul>
      )}
      <Button className="w-full" size="lg" disabled={busy} onClick={() => void merge()}>
        {busy ? <Loader2 className="size-5 animate-spin" /> : null} Merge PDFs
      </Button>
    </Panel>
  );
}

function parseRanges(input: string, total: number): number[] {
  const wanted = new Set<number>();
  for (const part of input.split(",")) {
    const chunk = part.trim();
    if (!chunk) continue;
    const m = chunk.match(/^(\d+)\s*-\s*(\d+)$/);
    if (m) {
      const from = Number(m[1]);
      const to = Number(m[2]);
      for (let i = Math.min(from, to); i <= Math.max(from, to); i++) wanted.add(i);
    } else if (/^\d+$/.test(chunk)) {
      wanted.add(Number(chunk));
    } else {
      throw new Error(`"${chunk}" is not a valid page or range`);
    }
  }
  const pages = [...wanted].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  if (pages.length === 0) throw new Error("No valid pages selected");
  return pages;
}

function SplitTool() {
  const ref = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [ranges, setRanges] = useState("1-1");
  const [busy, setBusy] = useState(false);

  const load = async (f: File | undefined) => {
    if (!f) return;
    try {
      const doc = await PDFDocument.load(await f.arrayBuffer());
      setFile(f);
      setPageCount(doc.getPageCount());
      setRanges(`1-${doc.getPageCount()}`);
    } catch {
      toast.error("Could not read this PDF");
    }
  };

  const split = async () => {
    if (!file) {
      toast.error("Select a PDF first");
      return;
    }
    setBusy(true);
    try {
      const src = await PDFDocument.load(await file.arrayBuffer());
      const pages = parseRanges(ranges, src.getPageCount());
      const out = await PDFDocument.create();
      const copied = await out.copyPages(
        src,
        pages.map((p) => p - 1),
      );
      copied.forEach((p) => out.addPage(p));
      const bytes = await out.save();
      const blob = new Blob([bytes as unknown as ArrayBuffer], { type: "application/pdf" });
      const name = `${file.name.replace(/\.pdf$/i, "")}-pages.pdf`;
      await saveFile(blob, { name, kind: "pdf" });
      downloadBlob(blob, name);
      toast.success(`Extracted ${pages.length} page(s)`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not split this PDF");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel>
      <input
        ref={ref}
        type="file"
        accept="application/pdf"
        hidden
        onChange={(e) => void load(e.target.files?.[0])}
      />
      <Button className="w-full" variant="secondary" onClick={() => ref.current?.click()}>
        Select PDF
      </Button>
      {file && (
        <p className="truncate text-sm text-muted-foreground">
          {file.name} · {pageCount} pages
        </p>
      )}
      <div className="space-y-2">
        <Label htmlFor="ranges">Pages to extract (e.g. 1-3, 5, 8)</Label>
        <Input id="ranges" value={ranges} onChange={(e) => setRanges(e.target.value)} />
      </div>
      <Button className="w-full" size="lg" disabled={busy} onClick={() => void split()}>
        {busy ? <Loader2 className="size-5 animate-spin" /> : null} Split PDF
      </Button>
    </Panel>
  );
}

function CompressTool() {
  const ref = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(60);
  const [busy, setBusy] = useState(false);

  const compress = async () => {
    if (!file) {
      toast.error("Select a PDF first");
      return;
    }
    setBusy(true);
    try {
      const scale = quality >= 80 ? 1.6 : quality >= 50 ? 1.2 : 0.9;
      const pageImages = await pdfToImages(file, scale);
      const sized = await Promise.all(
        pageImages.map(async (dataUrl) => {
          const img = await loadImageElement(dataUrl);
          return { dataUrl, width: img.naturalWidth, height: img.naturalHeight };
        }),
      );
      const blob = await imagesToPdfBlob(sized, { compress: quality < 80 });
      const name = `${file.name.replace(/\.pdf$/i, "")}-compressed.pdf`;
      await saveFile(blob, { name, kind: "pdf" });
      downloadBlob(blob, name);
      toast.success(`${formatBytes(file.size)} → ${formatBytes(blob.size)}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not compress this PDF");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel>
      <input
        ref={ref}
        type="file"
        accept="application/pdf"
        hidden
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      />
      <Button className="w-full" variant="secondary" onClick={() => ref.current?.click()}>
        Select PDF
      </Button>
      {file && (
        <p className="truncate text-sm text-muted-foreground">
          {file.name} · {formatBytes(file.size)}
        </p>
      )}
      <div className="space-y-2">
        <Label>Quality: {quality}%</Label>
        <Slider
          value={[quality]}
          min={30}
          max={90}
          step={10}
          onValueChange={(v) => setQuality(v[0] ?? 60)}
        />
        <p className="text-xs text-muted-foreground">
          Pages are re-rendered as images, so text becomes non-selectable.
        </p>
      </div>
      <Button className="w-full" size="lg" disabled={busy} onClick={() => void compress()}>
        {busy ? <Loader2 className="size-5 animate-spin" /> : null} Compress PDF
      </Button>
    </Panel>
  );
}

function ToImagesTool() {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [baseName, setBaseName] = useState("page");

  const convert = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    setImages([]);
    try {
      const out = await pdfToImages(f, 1.8);
      setImages(out);
      setBaseName(f.name.replace(/\.pdf$/i, ""));
      toast.success(`Converted ${out.length} page(s)`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not convert this PDF");
    } finally {
      setBusy(false);
    }
  };

  const saveOne = async (dataUrl: string, index: number) => {
    const blob = dataUrlToBlob(dataUrl);
    const name = `${baseName}-${index + 1}.jpg`;
    await saveFile(blob, { name, kind: "image" });
    downloadBlob(blob, name);
  };

  return (
    <Panel>
      <input
        ref={ref}
        type="file"
        accept="application/pdf"
        hidden
        onChange={(e) => void convert(e.target.files?.[0])}
      />
      <Button className="w-full" size="lg" disabled={busy} onClick={() => ref.current?.click()}>
        {busy ? <Loader2 className="size-5 animate-spin" /> : null} Select PDF
      </Button>
      {images.length > 0 && (
        <>
          <Button
            className="w-full"
            variant="secondary"
            onClick={async () => {
              for (let i = 0; i < images.length; i++) await saveOne(images[i]!, i);
            }}
          >
            <Download className="size-4" /> Download all {images.length} images
          </Button>
          <ul className="grid grid-cols-2 gap-3">
            {images.map((src, i) => (
              <li key={i} className="rounded-xl border border-border p-2">
                <img src={src} alt={`Page ${i + 1}`} className="w-full rounded-lg object-contain" />
                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-2 w-full"
                  onClick={() => void saveOne(src, i)}
                >
                  Page {i + 1}
                </Button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Panel>
  );
}
