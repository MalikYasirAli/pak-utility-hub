import { canonical } from "@/lib/site";
import { ToolContent, faqJsonLd } from "@/components/ToolContent";
import { toolContent } from "@/lib/tool-content";
import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Download, Loader2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSettings } from "@/lib/settings";
import {
  dataUrlToBlob,
  fileToLoadedImage,
  loadImageElement,
  recompressDataUrl,
} from "@/lib/media";
import { downloadBlob, formatBytes, saveFile } from "@/lib/storage";

export const Route = createFileRoute("/photo-resize")({
  head: () => ({
    meta: [
      { title: "Photo Resize & Compress — Pak Utility Hub" },
      {
        name: "description",
        content:
          "Resize photos to custom or preset sizes, keep aspect ratio, compress quality and download instantly.",
      },
      { property: "og:title", content: "Photo Resize & Compress — Pak Utility Hub" },
      { property: "og:description", content: "Resize and compress any photo in your browser." },
      { property: "og:url", content: canonical("/photo-resize") },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(faqJsonLd(toolContent.photoResize.faqs)),
      },
    ],
    links: [{ rel: "canonical", href: canonical("/photo-resize") }],
  }),
  component: PhotoResizePage,
});

const presets = [
  { label: "Passport (413 × 531)", w: 413, h: 531 },
  { label: "CNIC photo (600 × 600)", w: 600, h: 600 },
  { label: "HD (1280 × 720)", w: 1280, h: 720 },
  { label: "Full HD (1920 × 1080)", w: 1920, h: 1080 },
  { label: "Instagram square (1080 × 1080)", w: 1080, h: 1080 },
];

function PhotoResizePage() {
  const { t } = useSettings();
  const inputRef = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<{ dataUrl: string; width: number; height: number; name: string } | null>(
    null,
  );
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [keepRatio, setKeepRatio] = useState(true);
  const [quality, setQuality] = useState(80);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ dataUrl: string; blob: Blob; name: string } | null>(null);

  const ratio = src ? src.width / src.height : 1;

  const pick = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    setBusy(true);
    try {
      const img = await fileToLoadedImage(file);
      setSrc({ dataUrl: img.dataUrl, width: img.width, height: img.height, name: img.name });
      setWidth(img.width);
      setHeight(img.height);
      setResult(null);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not read the image");
    } finally {
      setBusy(false);
    }
  };

  const setW = (v: number) => {
    setWidth(v);
    if (keepRatio && src) setHeight(Math.max(1, Math.round(v / ratio)));
    setResult(null);
  };
  const setH = (v: number) => {
    setHeight(v);
    if (keepRatio && src) setWidth(Math.max(1, Math.round(v * ratio)));
    setResult(null);
  };

  const resize = async () => {
    if (!src) {
      toast.error("Upload a photo first");
      return;
    }
    setBusy(true);
    try {
      const img = await loadImageElement(src.dataUrl);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(width));
      canvas.height = Math.max(1, Math.round(height));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas not supported in this browser");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const raw = canvas.toDataURL("image/jpeg", 0.95);
      const out = await recompressDataUrl(raw, {
        maxDimension: Math.max(canvas.width, canvas.height),
        quality: quality / 100,
      });
      const blob = dataUrlToBlob(out.dataUrl);
      const name = `${src.name.replace(/\.[^.]+$/, "")}-${canvas.width}x${canvas.height}.jpg`;
      setResult({ dataUrl: out.dataUrl, blob, name });
      await saveFile(blob, { name, kind: "image" });
      toast.success(`Resized (${formatBytes(blob.size)}) and saved to My Files`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not resize the photo");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AppShell title={t("photoResize")} showBack>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => void pick(e.target.files?.[0])}
      />
      <Button className="w-full" size="lg" onClick={() => inputRef.current?.click()} disabled={busy}>
        Upload photo
      </Button>

      {src && (
        <div className="mt-4 space-y-4">
          <div className="rounded-2xl border border-border bg-card p-3">
            <img
              src={src.dataUrl}
              alt="Original preview"
              className="mx-auto max-h-56 rounded-xl object-contain"
            />
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Original: {src.width} × {src.height}
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-border bg-card p-4">
            <div className="space-y-2">
              <Label>Preset sizes</Label>
              <Select
                onValueChange={(v) => {
                  const p = presets.find((x) => x.label === v);
                  if (!p) return;
                  setKeepRatio(false);
                  setWidth(p.w);
                  setHeight(p.h);
                  setResult(null);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose a preset" />
                </SelectTrigger>
                <SelectContent>
                  {presets.map((p) => (
                    <SelectItem key={p.label} value={p.label}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="w">Width (px)</Label>
                <Input
                  id="w"
                  type="number"
                  min={1}
                  value={width}
                  onChange={(e) => setW(Number(e.target.value) || 1)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="h">Height (px)</Label>
                <Input
                  id="h"
                  type="number"
                  min={1}
                  value={height}
                  onChange={(e) => setH(Number(e.target.value) || 1)}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="ratio"
                checked={keepRatio}
                onCheckedChange={(v) => setKeepRatio(v === true)}
              />
              <Label htmlFor="ratio">Maintain aspect ratio</Label>
            </div>

            <p className="text-xs text-muted-foreground">
              Warning: presets use exact dimensions without cropping. If a
              preset&apos;s aspect ratio differs from your photo, the result may
              look stretched.
            </p>

            <div className="space-y-2">
              <Label>Compression quality: {quality}%</Label>
              <Slider
                value={[quality]}
                min={20}
                max={100}
                step={5}
                onValueChange={(v) => {
                  setQuality(v[0] ?? 80);
                  setResult(null);
                }}
              />
            </div>

            <Button className="w-full" size="lg" onClick={() => void resize()} disabled={busy}>
              {busy ? <Loader2 className="size-5 animate-spin" /> : null} Resize photo
            </Button>
          </div>
        </div>
      )}

      {result && (
        <div className="mt-4 rounded-2xl border border-primary/40 bg-accent/50 p-4">
          <img
            src={result.dataUrl}
            alt="Resized result"
            className="mx-auto max-h-56 rounded-xl object-contain"
          />
          <p className="mt-2 text-center text-sm font-semibold">
            {result.name} · {formatBytes(result.blob.size)}
          </p>
          <Button className="mt-3 w-full" onClick={() => downloadBlob(result.blob, result.name)}>
            <Download className="size-4" /> {t("download")}
          </Button>
        </div>
      )}
      <ToolContent tool="photoResize" />
    </AppShell>
  );
}
