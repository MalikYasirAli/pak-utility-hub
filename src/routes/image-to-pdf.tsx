import { canonical } from "@/lib/site";
import { ToolContent, faqJsonLd } from "@/components/ToolContent";
import { toolContent } from "@/lib/tool-content";
import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Download, Loader2, Plus, Share2, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useSettings } from "@/lib/settings";
import { fileToLoadedImage, imagesToPdfBlob, type LoadedImage } from "@/lib/media";
import { downloadBlob, formatBytes, saveFile, shareBlob } from "@/lib/storage";

export const Route = createFileRoute("/image-to-pdf")({
  head: () => ({
    meta: [
      { title: "Image to PDF — Pak Utility Tools" },
      {
        name: "description",
        content:
          "Combine multiple photos into one PDF: reorder, remove, compress and download instantly in your browser.",
      },
      { property: "og:title", content: "Image to PDF Converter" },
      { property: "og:description", content: "Turn photos into a single compressed PDF, free." },
      { property: "og:url", content: canonical("/image-to-pdf") },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(faqJsonLd(toolContent.imageToPdf.faqs)),
      },
    ],
    links: [{ rel: "canonical", href: canonical("/image-to-pdf") }],
  }),
  component: ImageToPdfPage,
});

function ImageToPdfPage() {
  const { t } = useSettings();
  const inputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<LoadedImage[]>([]);
  const [name, setName] = useState("my-document");
  const [compress, setCompress] = useState(true);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; filename: string } | null>(null);

  const addFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setBusy(true);
    try {
      const loaded = await Promise.all(
        Array.from(fileList)
          .filter((f) => f.type.startsWith("image/"))
          .map(fileToLoadedImage),
      );
      if (loaded.length === 0) {
        toast.error("Please choose image files");
        return;
      }
      setImages((prev) => [...prev, ...loaded]);
      setResult(null);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not read the images");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const move = (index: number, dir: -1 | 1) => {
    setImages((prev) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      const a = next[index]!;
      next[index] = next[target]!;
      next[target] = a;
      return next;
    });
    setResult(null);
  };

  const generate = async () => {
    if (images.length === 0) {
      toast.error("Add at least one image first");
      return;
    }
    setBusy(true);
    try {
      const blob = await imagesToPdfBlob(images, { compress });
      const filename = `${name.trim() || "document"}.pdf`;
      setResult({ blob, filename });
      await saveFile(blob, { name: filename, kind: "pdf" });
      toast.success(`PDF ready (${formatBytes(blob.size)}) and saved to My Files`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not create the PDF");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AppShell title={t("imageToPdf")} showBack>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => void addFiles(e.target.files)}
      />

      <Button className="w-full" size="lg" onClick={() => inputRef.current?.click()} disabled={busy}>
        <Plus className="size-5" /> Select images
      </Button>

      {images.length > 0 && (
        <ul className="mt-4 space-y-3">
          {images.map((img, i) => (
            <li
              key={img.id}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3"
            >
              <img
                src={img.dataUrl}
                alt={img.name}
                className="size-16 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {i + 1}. {img.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {img.width} × {img.height}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                <Button size="icon" variant="secondary" onClick={() => move(i, -1)} aria-label="Move up">
                  <ArrowUp className="size-4" />
                </Button>
                <Button size="icon" variant="secondary" onClick={() => move(i, 1)} aria-label="Move down">
                  <ArrowDown className="size-4" />
                </Button>
                <Button
                  size="icon"
                  variant="destructive"
                  aria-label="Remove"
                  onClick={() => {
                    setImages((prev) => prev.filter((p) => p.id !== img.id));
                    setResult(null);
                  }}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5 space-y-4 rounded-2xl border border-border bg-card p-4">
        <div className="space-y-2">
          <Label htmlFor="pdfname">PDF name</Label>
          <Input
            id="pdfname"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="my-document"
          />
        </div>
        <div className="flex items-center justify-between">
          <Label htmlFor="compress">Compress PDF (smaller file)</Label>
          <Switch id="compress" checked={compress} onCheckedChange={setCompress} />
        </div>
        <Button className="w-full" size="lg" onClick={() => void generate()} disabled={busy}>
          {busy ? <Loader2 className="size-5 animate-spin" /> : null} Generate PDF
        </Button>
      </div>

      {result && (
        <div className="mt-4 rounded-2xl border border-primary/40 bg-accent/50 p-4">
          <p className="font-semibold">
            {result.filename} · {formatBytes(result.blob.size)}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={() => downloadBlob(result.blob, result.filename)}>
              <Download className="size-4" /> {t("download")}
            </Button>
            <Button
              variant="secondary"
              onClick={async () => {
                const ok = await shareBlob(result.blob, result.filename);
                if (!ok) toast.info("Sharing isn't supported here — use Download instead");
              }}
            >
              <Share2 className="size-4" /> {t("share")}
            </Button>
          </div>
        </div>
      )}
      <ToolContent
        intro={toolContent.imageToPdf.intro}
        steps={toolContent.imageToPdf.steps}
        faqs={toolContent.imageToPdf.faqs}
      />
    </AppShell>
  );
}
