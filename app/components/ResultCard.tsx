"use client";

import { NormalizedVideoResult } from "@/lib/types";

function formatDuration(seconds?: number): string | null {
  if (!seconds && seconds !== 0) return null;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// Thẻ kết quả — chi tiết chữ ký của thiết kế: viền trên/dưới có các "lỗ tua phim"
// (sprocket holes) gợi liên tưởng đến cuộn phim, đóng khung cho video vừa tra cứu.
export default function ResultCard({
  result,
}: {
  result: NormalizedVideoResult;
}) {
  const duration = formatDuration(result.durationSeconds);

  return (
    <div className="w-full max-w-lg animate-rise-in overflow-hidden rounded-xl2 border border-line bg-surface shadow-sm">
      <div className="sprocket-edge" />

      <div className="flex gap-4 p-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={result.thumbnailUrl}
          alt={result.title}
          className="h-24 w-16 flex-shrink-0 rounded-lg object-cover sm:h-28 sm:w-20"
        />

        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 font-display text-sm font-semibold text-ink sm:text-base">
            {result.title}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
            {result.authorName && <span>@{result.authorName}</span>}
            {duration && <span>· {duration}</span>}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 px-5 pb-5">
        <a
          href={result.videoUrl}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center rounded-xl2 bg-accent px-4 py-3 text-sm font-semibold text-white transition hover:bg-accent-dark"
        >
          Tải video MP4 (không logo)
        </a>

        {result.audioUrl && (
          <a
            href={result.audioUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-xl2 border border-line bg-canvas px-4 py-3 text-sm font-semibold text-ink transition hover:border-teal hover:text-teal"
          >
            Tải âm thanh MP3
          </a>
        )}

        {result.alternativeQualities && result.alternativeQualities.length > 1 && (
          <div className="mt-1 flex flex-wrap gap-2">
            {result.alternativeQualities.map((q) => (
              <a
                key={q.url}
                href={q.url}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted transition hover:border-teal hover:text-teal"
              >
                {q.label}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="sprocket-edge" />
    </div>
  );
}
