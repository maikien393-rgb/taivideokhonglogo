import { Platform } from "../types";
import { douyinProvider } from "./douyin";
import { tiktokProvider } from "./tiktok";
import { VideoProvider } from "./types";
import { youtubeProvider } from "./youtube";

// Bảng ánh xạ nền tảng -> provider tương ứng.
// Muốn đổi nhà cung cấp API bên thứ 3 cho 1 nền tảng: chỉ cần sửa provider đó,
// không cần đụng vào chỗ khác trong code.
const providerRegistry: Record<Platform, VideoProvider> = {
  tiktok: tiktokProvider,
  youtube: youtubeProvider,
  douyin: douyinProvider,
};

export function getProvider(platform: Platform): VideoProvider {
  return providerRegistry[platform];
}
