import { NextRequest, NextResponse } from "next/server";
import { detectPlatform, isLikelyUrl } from "@/lib/detectPlatform";
import { getProvider } from "@/lib/providers";
import { DownloadApiResponse, DownloadError } from "@/lib/types";

// Route xử lý chính: nhận URL -> nhận diện nền tảng -> gọi provider tương ứng
// -> trả về kết quả đã chuẩn hoá cho Frontend.
export async function POST(
  request: NextRequest,
): Promise<NextResponse<DownloadApiResponse>> {
  try {
    const body = await request.json();
    const url: string = (body?.url ?? "").toString().trim();

    // Bước 1: Kiểm tra rỗng.
    if (!url) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_URL",
            message: "Vui lòng dán link video vào ô nhập liệu.",
          },
        },
        { status: 400 },
      );
    }

    // Bước 2: Kiểm tra có phải URL hợp lệ không.
    if (!isLikelyUrl(url)) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_URL",
            message: "Đường link không hợp lệ. Vui lòng kiểm tra lại và dán đúng link video.",
          },
        },
        { status: 400 },
      );
    }

    // Bước 3: Nhận diện nền tảng bằng regex.
    const platform = detectPlatform(url);
    if (!platform) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "UNSUPPORTED_PLATFORM",
            message:
              "Hiện tại hệ thống chỉ hỗ trợ link từ TikTok, YouTube hoặc Douyin.",
          },
        },
        { status: 400 },
      );
    }

    // Bước 4: Gọi provider tương ứng (nơi thực sự gọi API bên thứ 3).
    const provider = getProvider(platform);
    const result = await provider.fetchVideoInfo(url);

    return NextResponse.json({ success: true, data: result }, { status: 200 });
  } catch (err) {
    // Bắt lỗi nghiệp vụ đã được các provider ném ra (DownloadError).
    if (err instanceof DownloadError) {
      const status = err.code === "MISSING_API_KEY" ? 500 : 422;
      return NextResponse.json(
        { success: false, error: { code: err.code, message: err.message } },
        { status },
      );
    }

    // Lỗi không xác định (parse JSON lỗi, lỗi mạng ngoài dự kiến, v.v.)
    console.error("[/api/download] Unexpected error:", err);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "UNKNOWN",
          message: "Đã có lỗi xảy ra. Vui lòng thử lại sau ít phút.",
        },
      },
      { status: 500 },
    );
  }
}
