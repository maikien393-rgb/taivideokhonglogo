import { Platform } from "./types";

// Regex nhận diện từng nền tảng. Vì các nền tảng có nhiều dạng link rút gọn
// (vm.tiktok.com, youtu.be, v.m.tiktok...) nên mỗi nền tảng có nhiều pattern.
const PATTERNS: Record<Platform, RegExp[]> = {
  tiktok: [
    /https?:\/\/(www\.|vm\.|vt\.|m\.)?tiktok\.com\/.+/i,
  ],
  youtube: [
    /https?:\/\/(www\.)?youtube\.com\/watch\?v=[\w-]+/i,
    /https?:\/\/(www\.)?youtube\.com\/shorts\/[\w-]+/i,
    /https?:\/\/youtu\.be\/[\w-]+/i,
  ],
  douyin: [
    /https?:\/\/(www\.|v\.)?douyin\.com\/.+/i,
  ],
};

/**
 * Nhận diện nền tảng từ URL người dùng dán vào.
 * Trả về null nếu không khớp bất kỳ pattern nào (link sai định dạng / không hỗ trợ).
 */
export function detectPlatform(rawUrl: string): Platform | null {
  const url = rawUrl.trim();

  for (const [platform, patterns] of Object.entries(PATTERNS) as [
    Platform,
    RegExp[],
  ][]) {
    if (patterns.some((pattern) => pattern.test(url))) {
      return platform;
    }
  }

  return null;
}

/**
 * Kiểm tra nhanh xem chuỗi có phải là một URL hợp lệ về mặt cú pháp không,
 * trước khi thử regex nhận diện nền tảng. Giúp phân biệt lỗi
 * "không phải URL" với lỗi "URL hợp lệ nhưng không hỗ trợ nền tảng này".
 */
export function isLikelyUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
