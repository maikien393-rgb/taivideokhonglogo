"use client";

import { useMemo, useState } from "react";
import { detectPlatform } from "@/lib/detectPlatform";
import { DownloadApiResponse, NormalizedVideoResult } from "@/lib/types";
import PlatformBadge from "./PlatformBadge";
import ResultCard from "./ResultCard";

type Status = "idle" | "loading" | "success" | "error";

export default function UrlForm() {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<NormalizedVideoResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Nhận diện nền tảng ngay khi người dùng gõ/dán, để hiển thị badge tức thì
  // (không cần chờ gọi API mới biết đây là link gì).
  const livePlatform = useMemo(() => detectPlatform(url), [url]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim() || status === "loading") return;

    setStatus("loading");
    setErrorMessage(null);
    setResult(null);

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const json: DownloadApiResponse = await res.json();

      if (json.success && json.data) {
        setResult(json.data);
        setStatus("success");
      } else {
        setErrorMessage(
          json.error?.message ?? "Đã có lỗi xảy ra. Vui lòng thử lại.",
        );
        setStatus("error");
      }
    } catch {
      setErrorMessage(
        "Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại.",
      );
      setStatus("error");
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <form onSubmit={handleSubmit} className="w-full max-w-lg">
        <div className="rounded-xl2 border border-line bg-surface p-2 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="url"
              inputMode="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Dán link TikTok, YouTube hoặc Douyin vào đây..."
              className="w-full flex-1 rounded-xl bg-transparent px-4 py-3 font-mono text-sm text-ink outline-none placeholder:text-muted/70"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="whitespace-nowrap rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? "Đang xử lý..." : "Tải xuống"}
            </button>
          </div>
          <div className="tape-ruler mx-2 mt-1 rounded-full" />
        </div>

        {/* Thanh tiến trình mô phỏng khi đang xử lý — chi tiết hoá trải nghiệm chờ. */}
        {status === "loading" && (
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-line">
            <div className="h-full animate-fill-bar rounded-full bg-accent" />
          </div>
        )}

        {livePlatform && status !== "loading" && (
          <div className="mt-3 flex justify-center">
            <PlatformBadge platform={livePlatform} />
          </div>
        )}
      </form>

      {status === "error" && errorMessage && (
        <div className="w-full max-w-lg rounded-xl2 border border-accent/30 bg-accent-soft px-4 py-3 text-center text-sm font-medium text-accent-dark">
          {errorMessage}
        </div>
      )}

      {status === "success" && result && <ResultCard result={result} />}
    </div>
  );
}
