import { getToken } from "./api";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:4000"
).replace(/\/$/, "");

export async function presignAndUpload(
  kind: "pdf" | "audio",
  file: File,
  onProgress: (percent: number) => void
): Promise<{ key: string; contentType: string }> {
  const fallbackType = kind === "pdf" ? "application/pdf" : "audio/mpeg";
  const contentType = file.type || fallbackType;
  const token = getToken();

  // 1. Request a presigned upload URL from your backend (< 1 KB JSON)
  const presignRes = await fetch(`${API_BASE_URL}/api/uploads/presign`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      kind,
      fileName: file.name,
      contentType,
      fileSizeBytes: file.size,
    }),
  });

  const presignData = await presignRes.json().catch(() => ({}));
  if (!presignRes.ok || !presignData.uploadUrl || !presignData.key) {
    throw new Error(
      presignData.error || `Could not prepare upload (${presignRes.status})`
    );
  }

  const { uploadUrl, key } = presignData as { uploadUrl: string; key: string };

  // 2. Upload the file directly to Backblaze B2 / S3 with progress tracking
  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", uploadUrl);
    xhr.setRequestHeader("Content-Type", contentType);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress(100);
        resolve();
      } else {
        reject(new Error(`Storage upload failed (${xhr.status})`));
      }
    };

    xhr.onerror = () => {
      reject(new Error("Network error while uploading file. Please try again."));
    };

    xhr.send(file);
  });

  return { key, contentType };
}
