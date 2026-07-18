import { DownloadError, NormalizedVideoResult } from "../types";
import { getMockResult, isDemoModeEnabled } from "./mock";
import { fetchWithTimeout, VideoProvider } from "./types";

/**
 * Provider YouTube.
 *
 * LƯU Ý QUAN TRỌNG: YouTube Data API (chính chủ Google) CHỈ trả về metadata
 * (tiêu đề, thumbnail, thời lượng...), KHÔNG cung cấp link tải video trực tiếp
 * vì lý do bản quyền. Để lấy link MP4/MP3 tải trực tiếp, bạn cần dùng một API
 * tải video của bên thứ 3 trên RapidAPI (ví dụ: "YouTube Media Downloader",
 * "Youtube MP3/MP4 Downloader"...).
 *
 * CÁCH GẮN API KEY THẬT:
 * 1. Đăng ký API tải video YouTube trên RapidAPI.
 * 2. Thêm vào .env.local:
 *      YOUTUBE_RAPIDAPI_KEY=xxxxxxxx
 *      YOUTUBE_RAPIDAPI_HOST=youtube-media-downloader.p.rapidapi.com
 * 3. Sửa RAPIDAPI_ENDPOINT + phần map response cho khớp cấu trúc JSON thật.
 */

const RAPIDAPI_ENDPOINT =
  "https://youtube-media-downloader.p.rapidapi.com/v2/video/details";

function extractVideoId(url: string): string | null {
  const patterns = [
    /[?&]v=([\w-]{11})/,
    /youtu\.be\/([\w-]{11})/,
    /shorts\/([\w-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export const youtubeProvider: VideoProvider = {
  async fetchVideoInfo(url: string): Promise<NormalizedVideoResult> {
    const apiKey = process.env.YOUTUBE_RAPIDAPI_KEY;
    const apiHost = process.env.YOUTUBE_RAPIDAPI_HOST;

    if (!apiKey || !apiHost) {
      if (isDemoModeEnabled()) {
        return getMockResult("youtube", url);
      }
      throw new DownloadError(
        "MISSING_API_KEY",
        "Chưa cấu hình API key cho YouTube. Vui lòng thêm YOUTUBE_RAPIDAPI_KEY vào file .env.local.",
      );
    }

    const videoId = extractVideoId(url);
    if (!videoId) {
      throw new DownloadError(
        "INVALID_URL",
        "Không thể xác định ID video YouTube từ đường link này.",
      );
    }

    let response: Response;
    try {
      response = await fetchWithTimeout(
        `${RAPIDAPI_ENDPOINT}?videoId=${videoId}`,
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
        "Máy chủ YouTube không phản hồi kịp thời. Vui lòng thử lại sau ít phút.",
      );
    }

    if (!response.ok) {
      throw new DownloadError(
        "PROVIDER_ERROR",
        "Không thể lấy dữ liệu video YouTube. Video có thể ở chế độ riêng tư hoặc bị giới hạn độ tuổi.",
      );
    }

    const json = await response.json();

    // Cấu trúc ví dụ (tuỳ API thực tế sẽ khác): { title, thumbnails, videos: { items: [{url, quality}] }, audios: { items: [...] } }
    const videos = json?.videos?.items || [];
    const audios = json?.audios?.items || [];
    const bestVideo = videos.sort(
      (a: any, b: any) => (b.height || 0) - (a.height || 0),
    )[0];

    if (!bestVideo) {
      throw new DownloadError(
        "PRIVATE_OR_REMOVED",
        "Không tìm thấy video. Video có thể ở chế độ riêng tư, đã bị xoá hoặc giới hạn khu vực.",
      );
    }

    return {
      platform: "youtube",
      title: json.title || "Video YouTube",
      thumbnailUrl: json.thumbnails?.[json.thumbnails.length - 1]?.url || "",
      authorName: json.channel?.name,
      durationSeconds: json.lengthSeconds,
      videoUrl: bestVideo.url,
      audioUrl: audios[0]?.url,
      alternativeQualities: videos.map((v: any) => ({
        label: v.quality || `${v.height}p`,
        url: v.url,
      })),
    };
  },
};
