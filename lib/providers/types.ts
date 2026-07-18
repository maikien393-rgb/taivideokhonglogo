import { NormalizedVideoResult } from "../types";

// Mọi provider (TikTok / YouTube / Douyin) đều phải implement interface này.
// Nhờ vậy, bạn có thể đổi nhà cung cấp API bên thứ 3 (RapidAPI khác nhau)
// mà không cần sửa code ở API route hay Frontend — chỉ cần sửa trong file provider.
export interface VideoProvider {
  fetchVideoInfo(url: string): Promise<NormalizedVideoResult>;
}

// Helper dùng chung: gọi fetch với timeout, vì nhiều API bên thứ 3 (RapidAPI)
// đôi khi phản hồi rất chậm hoặc treo request.
export async function fetchWithTimeout(
  input: string,
  init: RequestInit = {},
  timeoutMs = 15000,
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(input, {
      ...init,
      signal: controller.signal,
    });
    return response;
  } finally {
    clearTimeout(timeout);
  }
}
