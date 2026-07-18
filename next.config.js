/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cho phép hiển thị ảnh thumbnail lấy trực tiếp từ CDN của TikTok/YouTube/Douyin.
  // Khi thêm nhà cung cấp API mới, nhớ bổ sung domain CDN tương ứng vào đây.
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.tiktokcdn.com" },
      { protocol: "https", hostname: "**.tiktokcdn-us.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "**.douyinpic.com" },
      { protocol: "https", hostname: "**.douyincdn.com" },
    ],
  },
};

module.exports = nextConfig;
