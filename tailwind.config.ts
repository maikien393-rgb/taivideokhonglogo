import type { Config } from "tailwindcss";

// Hệ thống token thiết kế của dự án.
// Ý tưởng: giao diện lấy cảm hứng từ "cuộn phim" (filmstrip) — các lỗ tròn sprocket
// ở viền thẻ kết quả, thanh dán link giống thanh tua phim có vạch chia,
// và nút tải xuống là điểm nhấn màu "raspberry" duy nhất trên nền sáng trung tính.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F7F4", // nền trang, trắng ấm trung tính (không phải cream-cam mặc định)
        surface: "#FFFFFF",
        ink: "#14171A", // chữ chính
        muted: "#6B7280", // chữ phụ
        line: "#E4E4DF", // viền / hairline
        accent: {
          DEFAULT: "#FF3366", // raspberry — CTA duy nhất, dùng có chủ đích
          dark: "#E01F52",
          soft: "#FFE3EA",
        },
        teal: {
          DEFAULT: "#0EA5A4", // dùng cho nhãn nền tảng / trạng thái thành công
          soft: "#DDF5F4",
        },
        tiktok: "#14171A",
        youtube: "#FF3366",
        douyin: "#0EA5A4",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fill-bar": {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fill-bar": "fill-bar 1.1s ease-in-out",
        "rise-in": "rise-in 0.45s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
