import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Font hiển thị (tiêu đề) — hình khối, chắc chắn, phù hợp cảm giác "công cụ nhanh - gọn".
const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
});

// Font nội dung chính — dễ đọc trên di động.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

// Font mono — dùng cho URL / dữ liệu kỹ thuật (thời lượng, định dạng...).
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Tải Video TikTok, YouTube, Douyin Không Logo | FastReel",
  description:
    "Dán link video TikTok, YouTube hoặc Douyin để tải xuống bản gốc chất lượng cao, không watermark, miễn phí và nhanh chóng.",
  keywords: [
    "tải video tiktok không logo",
    "tải video youtube",
    "tải video douyin",
    "download video no watermark",
  ],
  openGraph: {
    title: "Tải Video TikTok, YouTube, Douyin Không Logo | FastReel",
    description:
      "Dán link video, nhận về file MP4/MP3 chất lượng cao không watermark trong vài giây.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body
        className={`${sora.variable} ${inter.variable} ${mono.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
