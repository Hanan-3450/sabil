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

  const url = `${API_BASE_URL}/api/uploads/direct?kind=${encodeURIComponent(
    kind
  )}&fileName=${encodeURIComponent(file.name)}&fileSizeBytes=${file.size}`;

  const key = await new Promise<string>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.setRequestHeader("Content-Type", contentType);
    if (token) {
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    }

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      const data = (() => {
        try {
          return JSON.parse(xhr.responseText);
        } catch {
          return {};
        }
      })();

      if (xhr.status >= 200 && xhr.status < 300 && data.key) {
        onProgress(100);
        resolve(data.key);
      } else {
        reject(new Error(data.error || `Upload failed (${xhr.status})`));
      }
    };

    xhr.onerror = () => {
      reject(new Error("Network error while uploading file. Please try again."));
    };

    xhr.send(file);
  });

  return { key, contentType };
}