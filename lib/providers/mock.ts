import { NormalizedVideoResult, Platform } from "../types";

/**
 * Dữ liệu giả lập (mock) — CHỈ dùng khi bật DEMO_MODE=true trong .env.local
 * và chưa cấu hình API key thật. Mục đích: cho phép bạn chạy thử toàn bộ
 * giao diện (loading state, ResultCard, nút tải...) ngay từ lần đầu clone
 * dự án, mà không cần đăng ký RapidAPI trước.
 *
 * Link trong đây là ảnh/video mẫu công khai, KHÔNG phải link tải thật.
 * Khi triển khai thật, hãy chắc chắn tắt DEMO_MODE (hoặc xoá biến này khỏi
 * .env.local) và điền API key thật cho từng provider.
 */
export function getMockResult(
  platform: Platform,
  sourceUrl: string,
): NormalizedVideoResult {
  const base = {
    tiktok: {
      title: "[DEMO] Video TikTok mẫu — chưa kết nối API thật",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&q=80",
      authorName: "demo_user",
    },
    youtube: {
      title: "[DEMO] Video YouTube mẫu — chưa kết nối API thật",
      thumbnailUrl: "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
      authorName: "Demo Channel",
    },
    douyin: {
      title: "[DEMO] Video Douyin mẫu — chưa kết nối API thật",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&q=80",
      authorName: "demo_user",
    },
  }[platform];

  return {
    platform,
    title: base.title,
    thumbnailUrl: base.thumbnailUrl,
    authorName: base.authorName,
    durationSeconds: 34,
    // File mẫu công khai chỉ để test UI, không phải video thật của sourceUrl.
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    audioUrl: undefined,
    alternativeQualities: [
      {
        label: "HD (demo)",
        url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      },
    ],
  };
}

export function isDemoModeEnabled(): boolean {
  return process.env.DEMO_MODE === "true";
}
