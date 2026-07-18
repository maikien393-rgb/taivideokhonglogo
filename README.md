# FastReel — Công cụ tải video TikTok / YouTube / Douyin không logo

Website cho phép người dùng dán link video TikTok, YouTube hoặc Douyin và
tải xuống bản gốc chất lượng cao, không watermark, kèm tuỳ chọn tách MP3.

## Cấu trúc thư mục

```
video-downloader/
├── app/
│   ├── api/download/route.ts     # API route xử lý request tải video
│   ├── components/
│   │   ├── PlatformBadge.tsx     # Nhãn hiển thị nền tảng vừa nhận diện
│   │   ├── ResultCard.tsx        # Thẻ kết quả (thumbnail + nút tải)
│   │   └── UrlForm.tsx           # Form nhập link, gọi API, quản lý trạng thái
│   ├── globals.css               # Style toàn cục + hiệu ứng "filmstrip"
│   ├── layout.tsx                # Layout gốc, fonts, metadata SEO
│   └── page.tsx                  # Trang chủ
├── lib/
│   ├── detectPlatform.ts         # Regex nhận diện TikTok/YouTube/Douyin
│   ├── types/index.ts            # Kiểu dữ liệu dùng chung
│   └── providers/
│       ├── types.ts              # Interface chung cho mọi provider
│       ├── tiktok.ts             # Gọi API TikTok (RapidAPI) — cần điền key
│       ├── youtube.ts            # Gọi API YouTube (RapidAPI) — cần điền key
│       ├── douyin.ts             # Gọi API Douyin (RapidAPI) — cần điền key
│       └── index.ts              # Dispatcher: chọn provider theo nền tảng
├── .env.local.example            # Mẫu khai báo API key
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Chạy dự án ở local

1. Cài Node.js phiên bản 18 trở lên.
2. Cài dependencies:
   ```bash
   npm install
   ```
3. Tạo file cấu hình API key:
   ```bash
   cp .env.local.example .env.local
   ```
   Sau đó điền `..._RAPIDAPI_KEY` bạn lấy được từ [RapidAPI](https://rapidapi.com)
   cho từng nền tảng (TikTok / YouTube / Douyin). Xem chi tiết hướng dẫn ngay
   trong comment đầu mỗi file tại `lib/providers/*.ts`.
4. Chạy server phát triển:
   ```bash
   npm run dev
   ```
5. Mở trình duyệt tại `http://localhost:3000`.

> Nếu chưa điền API key và `DEMO_MODE` không bật, hệ thống sẽ trả lỗi thân
> thiện "Chưa cấu hình API key cho ..." thay vì lỗi khó hiểu, để bạn biết
> chính xác cần làm gì tiếp theo.

### Chế độ Demo (test UI mà chưa cần API key thật)

Trong `.env.local`, giữ `DEMO_MODE=true` (mặc định trong file mẫu) để mọi
link TikTok/YouTube/Douyin hợp lệ trả về dữ liệu **giả lập** — giúp bạn kiểm
tra toàn bộ luồng giao diện (badge nhận diện, loading bar, ResultCard, nút
tải) ngay lập tức. Video/ảnh trong chế độ demo là file mẫu công khai, không
phải nội dung thật từ link bạn dán vào.

Khi đã sẵn sàng dùng API thật: điền đầy đủ `..._RAPIDAPI_KEY` cho nền tảng
tương ứng và đặt `DEMO_MODE=false` (hoặc xoá dòng đó) — provider sẽ tự động
ưu tiên gọi API thật thay vì trả dữ liệu giả.

## Cách gắn API bên thứ 3 (RapidAPI)

Mỗi nền tảng có một provider riêng trong `lib/providers/`. Để đổi hoặc thêm
API mới:

1. Tìm một API "video downloader no watermark" phù hợp trên RapidAPI.
2. Cập nhật `RAPIDAPI_ENDPOINT` trong file provider tương ứng.
3. Sửa phần đọc JSON response (`data.play`, `data.hdplay`, ...) cho khớp với
   cấu trúc dữ liệu thật mà API bạn chọn trả về — mỗi API đặt tên field khác
   nhau nên bước này bắt buộc phải kiểm tra tài liệu của API đó.
4. Không cần sửa gì ở `app/api/download/route.ts` hay Frontend — kiến trúc đã
   tách biệt sẵn.

## Deploy lên Vercel

1. Đẩy code lên một repository GitHub/GitLab (kiểm tra kỹ diff trước khi
   commit và đảm bảo push đúng branch, tránh nhầm sang production).
2. Vào [vercel.com](https://vercel.com) → **New Project** → chọn repo vừa đẩy.
3. Ở bước cấu hình, mở **Environment Variables** và khai báo đầy đủ các biến
   trong `.env.local.example` (giá trị thật, không commit `.env.local` lên git).
4. Nhấn **Deploy**. Vercel sẽ tự nhận diện đây là dự án Next.js và build sẵn.
5. Mỗi lần push lên branch chính, Vercel sẽ tự động deploy lại bản production.

## Ghi chú mở rộng

- **Monetization**: có thể chèn banner quảng cáo hoặc link affiliate ở khu vực
  dưới `ResultCard` trong `app/page.tsx`, giữ nguyên phần form chính để không
  ảnh hưởng trải nghiệm lõi.
- **Thêm nền tảng mới** (Facebook, Instagram...): thêm giá trị vào `Platform`
  trong `lib/types/index.ts`, thêm regex trong `lib/detectPlatform.ts`, và tạo
  1 file provider mới trong `lib/providers/`.
- Dự án không tự crawl dữ liệu — toàn bộ việc trích xuất link không watermark
  phụ thuộc vào API bên thứ 3 mà bạn cấu hình, theo đúng gợi ý ban đầu.
