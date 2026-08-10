import { get, set, del, keys } from "idb-keyval";

export type StoredKind = "pdf" | "image" | "cv";

export type StoredFile = {
  id: string;
  name: string;
  kind: StoredKind;
  mime: string;
  size: number;
  createdAt: number;
};

const INDEX_KEY = "put:index";

export async function listFiles(): Promise<StoredFile[]> {
  const idx = (await get<StoredFile[]>(INDEX_KEY)) ?? [];
  return idx.sort((a, b) => b.createdAt - a.createdAt);
}

export async function saveFile(
  blob: Blob,
  meta: { name: string; kind: StoredKind },
): Promise<StoredFile> {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const entry: StoredFile = {
    id,
    name: meta.name,
    kind: meta.kind,
    mime: blob.type || "application/octet-stream",
    size: blob.size,
    createdAt: Date.now(),
  };
  await set(`put:blob:${id}`, blob);
  const idx = (await get<StoredFile[]>(INDEX_KEY)) ?? [];
  await set(INDEX_KEY, [entry, ...idx]);
  return entry;
}

export async function getBlob(id: string): Promise<Blob | undefined> {
  return get<Blob>(`put:blob:${id}`);
}

export async function deleteFile(id: string): Promise<void> {
  await del(`put:blob:${id}`);
  const idx = (await get<StoredFile[]>(INDEX_KEY)) ?? [];
  await set(
    INDEX_KEY,
    idx.filter((f) => f.id !== id),
  );
}

export async function clearAll(): Promise<void> {
  const all = await keys();
  await Promise.all(all.filter((k) => String(k).startsWith("put:")).map((k) => del(k)));
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function shareBlob(blob: Blob, filename: string): Promise<boolean> {
  const nav = navigator as Navigator & {
    canShare?: (data: { files: File[] }) => boolean;
    share?: (data: { files: File[]; title?: string }) => Promise<void>;
  };
  const file = new File([blob], filename, { type: blob.type });
  if (nav.canShare?.({ files: [file] }) && nav.share) {
    await nav.share({ files: [file], title: filename });
    return true;
  }
  return false;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
