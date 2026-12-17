import { canonical } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Download,
  ExternalLink,
  Loader2,
  Trash2,
  FileText,
  Image as ImageIcon,
  IdCard,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/lib/settings";
import {
  deleteFile,
  downloadBlob,
  formatBytes,
  getBlob,
  listFiles,
  type StoredFile,
} from "@/lib/storage";

export const Route = createFileRoute("/files")({
  head: () => ({
    meta: [
      { title: "My Files — Pak Utility Hub" },
      {
        name: "description",
        content: "Open, download or delete the PDFs, resized photos and CVs you created.",
      },
      { property: "og:title", content: "My Files — Pak Utility Hub" },
      { property: "og:description", content: "Your saved PDFs, photos and CVs, stored on device." },
      { property: "og:url", content: canonical("/files") },
      { name: "robots", content: "noindex,follow" },
    ],
    links: [{ rel: "canonical", href: canonical("/files") }],
  }),
  component: FilesPage,
});

const icons = { pdf: FileText, image: ImageIcon, cv: IdCard };

function FilesPage() {
  const { t } = useSettings();
  const [files, setFiles] = useState<StoredFile[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      setFiles(await listFiles());
    } catch {
      toast.error("Could not load your files");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const handleOpen = async (f: StoredFile) => {
    const blob = await getBlob(f.id);
    if (!blob) {
      toast.error("File data is missing");
      return;
    }
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener");
    setTimeout(() => URL.revokeObjectURL(url), 20000);
  };

  const handleDownload = async (f: StoredFile) => {
    const blob = await getBlob(f.id);
    if (!blob) {
      toast.error("File data is missing");
      return;
    }
    downloadBlob(blob, f.name);
  };

  const handleDelete = async (f: StoredFile) => {
    await deleteFile(f.id);
    toast.success("Deleted");
    void refresh();
  };

  return (
    <AppShell title={t("myFiles")}>
      {loading ? (
        <div className="flex justify-center py-16 text-muted-foreground">
          <Loader2 className="size-6 animate-spin" />
        </div>
      ) : files.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center">
          <p className="font-semibold">{t("noFiles")}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t("noFilesDesc")}</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {files.map((f) => {
            const Icon = icons[f.kind];
            return (
              <li
                key={f.id}
                className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)]"
              >
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{f.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatBytes(f.size)} · {new Date(f.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button size="sm" variant="secondary" onClick={() => void handleOpen(f)}>
                    <ExternalLink className="size-4" /> {t("open")}
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => void handleDownload(f)}>
                    <Download className="size-4" /> {t("download")}
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => void handleDelete(f)}>
                    <Trash2 className="size-4" /> {t("delete")}
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </AppShell>
  );
}
