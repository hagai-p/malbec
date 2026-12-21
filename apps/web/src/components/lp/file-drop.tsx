"use client";

import { useId, useRef, useState } from "react";
import { startUpload, type UploadBucket } from "@/lib/upload-actions";

const ALLOWED = ["pdf", "png", "jpg", "jpeg", "webp"];
const MAX = 40 * 1024 * 1024;
const size = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

/** Checks a file in the browser before upload. Returns a message, or "" when it is fine. */
export function fileProblem(f: File | null) {
  if (!f) return "Choose a file.";
  const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
  if (!ALLOWED.includes(ext)) return "Use a PDF or an image (PNG, JPG, WebP) so it can be shown view-only.";
  if (f.size > MAX) return "The file is larger than 40 MB.";
  if (!f.size) return "The file is empty.";
  return "";
}

/** Sends the file straight to private storage with a one-time signed URL; reports progress 0–100. */
export async function uploadDirect(bucket: UploadBucket, file: File, onProgress: (p: number) => void, userId?: string): Promise<{ path: string } | { error: string }> {
  const start = await startUpload(bucket, file.name, file.size, userId);
  if ("error" in start) return start;
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", start.url);
    xhr.setRequestHeader("x-upsert", "false");
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => resolve(xhr.status >= 200 && xhr.status < 300 ? { path: start.path } : { error: `Upload failed (${xhr.status}). Please try again.` });
    xhr.onerror = () => resolve({ error: "Upload failed: the connection was interrupted. Please try again." });
    // Same multipart shape the Supabase client uses for signed uploads.
    const body = new FormData();
    body.append("cacheControl", "3600");
    body.append("", file);
    xhr.send(body);
  });
}

/** A large, obvious file picker: click anywhere on it, or drag a file onto it. */
export function FileDrop({ file, onFile, error, progress, titleFrom }: {
  file: File | null; onFile: (f: File | null) => void; error?: string; progress?: number | null;
  /** Called with a title made from the file name, so an empty Title field can be filled. */
  titleFrom?: (title: string) => void;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const pick = (f: File | null) => {
    onFile(f);
    if (f && titleFrom) titleFrom(f.name.replace(/\.[^.]+$/, "").replace(/[_]+/g, " ").trim());
  };
  return (
    <div>
      <span className="label">File (PDF or image, up to 40 MB)</span>
      <input ref={input} id={id} type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/*" className="sr-only"
        onChange={(e) => pick(e.target.files?.[0] ?? null)} />
      {file ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-tint px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink">{file.name}</p>
            <p className="text-xs text-muted">{size(file.size)}{progress != null && ` · uploading ${progress}%`}</p>
          </div>
          <div className="flex gap-4 text-sm">
            <label htmlFor={id} className="cursor-pointer text-accent underline">Change</label>
            <button type="button" className="text-muted underline" onClick={() => { onFile(null); if (input.current) input.current.value = ""; }}>Remove</button>
          </div>
        </div>
      ) : (
        <label
          htmlFor={id}
          onDragOver={(e) => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files?.[0] ?? null); }}
          className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-8 text-center transition-colors ${over ? "border-accent bg-red-tint" : "border-line hover:border-accent hover:bg-tint"}`}
        >
          <span className="btn-ghost !py-2">Choose a file from your computer</span>
          <span className="text-sm text-muted">or drag a PDF or image here</span>
        </label>
      )}
      {error && <p className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  );
}
