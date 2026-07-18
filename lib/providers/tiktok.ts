import { DownloadError, NormalizedVideoResult } from "../types";
import { getMockResult, isDemoModeEnabled } from "./mock";
import { fetchWithTimeout, VideoProvider } from "./types";

/**
 * Provider TikTok.
 *
 * MẶC ĐỊNH (FREE, KHÔNG CẦN KEY):
 * Dùng endpoint công khai của TikWM (https://www.tikwm.com/api/) — dịch vụ
 * miễn phí, không cần đăng ký, được rất nhiều tool tải TikTok không logo
 * dùng ngầm bên dưới. Vì miễn phí và dùng chung nên có thể có giới hạn tốc
 * độ (rate limit) hoặc chậm vào giờ cao điểm — phù hợp để test và dùng cá
 * nhân/traffic vừa phải, chưa chắc ổn định cho quy mô production lớn.
 *
 * NÂNG CẤP LÊN RAPIDAPI (khi cần ổn định/SLA hơn):
 * 1. Đăng ký một API "TikTok Download Without Watermark" trên RapidAPI
 *    (ví dụ: "TikTok Video No Watermark" hoặc "TikWM API" bản RapidAPI).
 * 2. Thêm vào file .env.local:
 *      TIKTOK_RAPIDAPI_KEY=xxxxxxxx
 *      TIKTOK_RAPIDAPI_HOST=tiktok-video-no-watermark2.p.rapidapi.com
 * 3. Khi 2 biến trên được cấu hình, code sẽ TỰ ĐỘNG ưu tiên gọi RapidAPI
 *    thay vì endpoint free — không cần sửa gì thêm.
 * 4. Nếu đổi sang một API RapidAPI khác có cấu trúc JSON khác, sửa lại phần
 *    map response bên dưới cho khớp (mỗi API đặt tên field khác nhau, ví dụ:
 *    data.play, data.hdplay, data.wmplay...).
 */

const FREE_ENDPOINT = "https://www.tikwm.com/api/";
const RAPIDAPI_ENDPOINT = "https://tiktok-video-no-watermark2.p.rapidapi.com/";

function normalizeTikwmResponse(data: any): NormalizedVideoResult {
  return {
    platform: "tiktok",
    title: data.title || "Video TikTok",
    thumbnailUrl: data.cover || data.origin_cover || "",
    authorName: data.author?.nickname,
    durationSeconds: data.duration,
    videoUrl: data.hdplay || data.play,
    audioUrl: data.music,
    alternativeQualities: [
      data.play ? { label: "SD (không logo)", url: data.play } : null,
      data.hdplay ? { label: "HD (không logo)", url: data.hdplay } : null,
    ].filter(Boolean) as { label: string; url: string }[],
  };
}

export const tiktokProvider: VideoProvider = {
  async fetchVideoInfo(url: string): Promise<NormalizedVideoResult> {
    const apiKey = process.env.TIKTOK_RAPIDAPI_KEY;
    const apiHost = process.env.TIKTOK_RAPIDAPI_HOST;
    const useRapidApi = Boolean(apiKey && apiHost);

    // Nếu bật DEMO_MODE và chưa cấu hình RapidAPI, ưu tiên demo trước
    // (giữ hành vi cũ để không phá vỡ luồng demo có sẵn).
    if (!useRapidApi && isDemoModeEnabled()) {
      return getMockResult("tiktok", url);
    }

    let response: Response;
    try {
      response = await fetchWithTimeout(
        useRapidApi
          ? `${RAPIDAPI_ENDPOINT}?url=${encodeURIComponent(url)}&hd=1`
          : `${FREE_ENDPOINT}?url=${encodeURIComponent(url)}&hd=1`,
        {
          method: "GET",
          headers: useRapidApi
            ? {
                "x-rapidapi-key": apiKey as string,
                "x-rapidapi-host": apiHost as string,
              }
            : {},
        },
      );
    } catch (err) {
      throw new DownloadError(
        "PROVIDER_TIMEOUT",
        "Máy chủ TikTok không phản hồi kịp thời. Vui lòng thử lại sau ít phút.",
      );
    }

    if (!response.ok) {
      throw new DownloadError(
        "PROVIDER_ERROR",
        "Không thể lấy dữ liệu video TikTok. Video có thể ở chế độ riêng tư hoặc đã bị gỡ.",
      );
    }

    const json = await response.json();
    const data = json?.data;

    // Cả endpoint free (TikWM) và bản RapidAPI dựa trên TikWM đều trả cùng
    // cấu trúc: { data: { play, hdplay, wmplay, music, title, cover, duration, author } }
    if (!data || (!data.play && !data.hdplay)) {
      throw new DownloadError(
        "PRIVATE_OR_REMOVED",
        "Không tìm thấy video. Video có thể ở chế độ riêng tư hoặc đã bị xoá.",
      );
    }

    return normalizeTikwmResponse(data);
  },
};
