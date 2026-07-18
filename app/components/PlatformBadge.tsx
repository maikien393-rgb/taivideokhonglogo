import { Platform } from "@/lib/types";

const LABELS: Record<Platform, string> = {
  tiktok: "TikTok",
  youtube: "YouTube",
  douyin: "Douyin",
};

const DOT_COLOR: Record<Platform, string> = {
  tiktok: "bg-ink",
  youtube: "bg-accent",
  douyin: "bg-teal",
};

// Nhãn nhỏ hiển thị nền tảng vừa được nhận diện từ link người dùng dán vào.
// Cho người dùng phản hồi tức thì rằng hệ thống đã "hiểu" đúng link của họ.
export default function PlatformBadge({ platform }: { platform: Platform }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink">
      <span className={`h-1.5 w-1.5 rounded-full ${DOT_COLOR[platform]}`} />
      Đã nhận diện: {LABELS[platform]}
    </span>
  );
}
