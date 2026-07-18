import { DownloadError, NormalizedVideoResult } from "../types";
import { getMockResult, isDemoModeEnabled } from "./mock";
import { fetchWithTimeout, VideoProvider } from "./types";

/**
 * Provider Douyin (bản Trung Quốc của TikTok).
 *
 * CÁCH GẮN API KEY THẬT:
 * 1. Đăng ký API "Douyin Video Downloader" / "Douyin No Watermark" trên RapidAPI.
 * 2. Thêm vào .env.local:
 *      DOUYIN_RAPIDAPI_KEY=xxxxxxxx
 *      DOUYIN_RAPIDAPI_HOST=douyin-video-no-watermark.p.rapidapi.com
 * 3. Sửa RAPIDAPI_ENDPOINT + phần map response cho khớp cấu trúc JSON thật
 *    (mỗi API Douyin trên RapidAPI có schema khác nhau khá nhiều).
 */

const RAPIDAPI_ENDPOINT = "https://douyin-video-no-watermark.p.rapidapi.com/";

export const douyinProvider: VideoProvider = {
  async fetchVideoInfo(url: string): Promise<NormalizedVideoResult> {
    const apiKey = process.env.DOUYIN_RAPIDAPI_KEY;
    const apiHost = process.env.DOUYIN_RAPIDAPI_HOST;

    if (!apiKey || !apiHost) {
      if (isDemoModeEnabled()) {
        return getMockResult("douyin", url);
      }
      throw new DownloadError(
        "MISSING_API_KEY",
        "Chưa cấu hình API key cho Douyin. Vui lòng thêm DOUYIN_RAPIDAPI_KEY vào file .env.local.",
      );
    }

    let response: Response;
    try {
      response = await fetchWithTimeout(
        `${RAPIDAPI_ENDPOINT}?url=${encodeURIComponent(url)}`,
        {
          method: "GET",
          headers: {
            "x-rapidapi-key": apiKey,
            "x-rapidapi-host": apiHost,
          },
        },
      );
    } catch (err) {
      throw new DownloadError(
        "PROVIDER_TIMEOUT",
        "Máy chủ Douyin không phản hồi kịp thời. Vui lòng thử lại sau ít phút.",
      );
    }

    if (!response.ok) {
      throw new DownloadError(
        "PROVIDER_ERROR",
        "Không thể lấy dữ liệu video Douyin. Video có thể ở chế độ riêng tư hoặc đã bị gỡ.",
      );
    }

    const json = await response.json();
    const data = json?.data;

    if (!data || !data.video_url) {
      throw new DownloadError(
        "PRIVATE_OR_REMOVED",
        "Không tìm thấy video. Video có thể ở chế độ riêng tư hoặc đã bị xoá.",
      );
    }

    return {
      platform: "douyin",
      title: data.title || "Video Douyin",
      thumbnailUrl: data.cover_url || "",
      authorName: data.author,
      durationSeconds: data.duration,
      videoUrl: data.video_url,
      audioUrl: data.music_url,
    };
  },
};
