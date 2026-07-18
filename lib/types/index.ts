// Các nền tảng được hỗ trợ.
// Thêm nền tảng mới: bổ sung giá trị vào đây + tạo 1 provider tương ứng
// trong lib/providers.
export type Platform = "tiktok" | "youtube" | "douyin";

// Cấu trúc dữ liệu CHUẨN HOÁ mà mọi provider phải trả về,
// bất kể API bên thứ 3 (RapidAPI, v.v.) trả JSON theo định dạng gì.
// Điều này giúp Frontend không cần biết đang gọi API nào.
export interface NormalizedVideoResult {
  platform: Platform;
  title: string;
  thumbnailUrl: string;
  authorName?: string;
  durationSeconds?: number;
  // Link tải trực tiếp video KHÔNG watermark, chất lượng cao nhất mà API cung cấp.
  videoUrl: string;
  // Link tải audio (MP3) tách riêng, nếu API hỗ trợ.
  audioUrl?: string;
  // Danh sách chất lượng thay thế (vd: youtube có nhiều mức 1080p/720p...).
  alternativeQualities?: {
    label: string; // vd: "1080p", "HD", "SD"
    url: string;
  }[];
}

// Các mã lỗi nghiệp vụ dùng chung, để Frontend hiển thị đúng thông báo tiếng Việt.
export type DownloadErrorCode =
  | "INVALID_URL"
  | "UNSUPPORTED_PLATFORM"
  | "PRIVATE_OR_REMOVED"
  | "PROVIDER_TIMEOUT"
  | "PROVIDER_ERROR"
  | "MISSING_API_KEY"
  | "UNKNOWN";

export class DownloadError extends Error {
  code: DownloadErrorCode;
  constructor(code: DownloadErrorCode, message: string) {
    super(message);
    this.code = code;
    this.name = "DownloadError";
  }
}

// Response chuẩn của API route /api/download
export interface DownloadApiResponse {
  success: boolean;
  data?: NormalizedVideoResult;
  error?: {
    code: DownloadErrorCode;
    message: string; // Thông báo thân thiện, đã dịch tiếng Việt
  };
}
