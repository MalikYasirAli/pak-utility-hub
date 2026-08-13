import { canonical } from "@/lib/site";
import { ToolContent, faqJsonLd } from "@/components/ToolContent";
import { toolContent } from "@/lib/tool-content";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import jsQR from "jsqr";
import { Camera, CameraOff, Copy, ExternalLink, ImageUp, Loader2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/lib/settings";
import { loadImageElement, readFileAsDataURL } from "@/lib/media";

export const Route = createFileRoute("/qr-scanner")({
  head: () => ({
    meta: [
      { title: "QR Scanner — Pak Utility Tools" },
      {
        name: "description",
        content:
          "Scan QR codes with your camera or upload a QR image, then copy the result or open the link.",
      },
      { property: "og:title", content: "QR Code Scanner" },
      { property: "og:description", content: "Scan or upload QR codes right in your browser." },
      { property: "og:url", content: canonical("/qr-scanner") },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(faqJsonLd(toolContent.qrScanner.faqs)),
      },
    ],
    links: [{ rel: "canonical", href: canonical("/qr-scanner") }],
  }),
  component: QrScannerPage,
});

function QrScannerPage() {
  const { t } = useSettings();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const [scanning, setScanning] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const stop = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((tr) => tr.stop());
    streamRef.current = null;
    setScanning(false);
  };

  useEffect(() => () => stop(), []);

  const tick = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState !== video.HAVE_ENOUGH_DATA) {
      rafRef.current = requestAnimationFrame(tick);
      return;
    }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(data.data, data.width, data.height, { inversionAttempts: "dontInvert" });
    if (code?.data) {
      setResult(code.data);
      toast.success("QR code detected");
      stop();
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
  };

  const start = async () => {
    setResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      setScanning(true);
      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play();
      }
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setScanning(false);
      toast.error("Camera unavailable — allow camera access or upload a QR image instead");
    }
  };

  const scanImage = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setResult(null);
    try {
      const img = await loadImageElement(await readFileAsDataURL(file));
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("Canvas not supported in this browser");
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(data.data, data.width, data.height);
      if (!code?.data) throw new Error("No QR code found in that image");
      setResult(code.data);
      toast.success("QR code detected");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not read the image");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const isUrl = result ? /^https?:\/\//i.test(result.trim()) : false;

  return (
    <AppShell title={t("qrScanner")} showBack>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="relative aspect-square w-full bg-secondary">
          <video
            ref={videoRef}
            playsInline
            muted
            className={`size-full object-cover ${scanning ? "" : "hidden"}`}
          />
          {!scanning && (
            <div className="grid size-full place-items-center text-muted-foreground">
              <Camera className="size-12" />
            </div>
          )}
          {scanning && (
            <div className="pointer-events-none absolute inset-10 rounded-2xl border-4 border-primary/80" />
          )}
        </div>
        <canvas ref={canvasRef} className="hidden" />
        <div className="grid grid-cols-2 gap-2 p-3">
          {scanning ? (
            <Button variant="destructive" onClick={stop}>
              <CameraOff className="size-4" /> Stop
            </Button>
          ) : (
            <Button onClick={() => void start()}>
              <Camera className="size-4" /> Start camera
            </Button>
          )}
          <Button variant="secondary" disabled={busy} onClick={() => fileRef.current?.click()}>
            {busy ? <Loader2 className="size-4 animate-spin" /> : <ImageUp className="size-4" />}{" "}
            Upload QR
          </Button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => void scanImage(e.target.files?.[0])}
        />
      </div>

      {result && (
        <div className="mt-4 rounded-2xl border border-primary/40 bg-accent/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Result
          </p>
          <p className="mt-1 break-all font-medium">{result}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(result);
                  toast.success("Copied to clipboard");
                } catch {
                  toast.error("Clipboard not available");
                }
              }}
            >
              <Copy className="size-4" /> Copy
            </Button>
            {isUrl && (
              <Button
                variant="secondary"
                onClick={() => window.open(result.trim(), "_blank", "noopener")}
              >
                <ExternalLink className="size-4" /> Open link
              </Button>
            )}
          </div>
        </div>
      )}
      <ToolContent
        intro={toolContent.qrScanner.intro}
        steps={toolContent.qrScanner.steps}
        faqs={toolContent.qrScanner.faqs}
      />
    </AppShell>
  );
}
