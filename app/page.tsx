import UrlForm from "./components/UrlForm";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-canvas">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center px-5 py-14 sm:py-20">
        {/* Nhãn nền tảng hỗ trợ — đặt trên tiêu đề để xác nhận phạm vi công cụ ngay từ đầu */}
        <div className="mb-5 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wide text-muted">
          <span>TikTok</span>
          <span className="text-line">/</span>
          <span>YouTube</span>
          <span className="text-line">/</span>
          <span>Douyin</span>
        </div>

        <h1 className="text-center font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
          Tải Video TikTok, YouTube, Douyin{" "}
          <span className="text-accent">Không Logo</span>
        </h1>
        <p className="mt-3 max-w-md text-center text-sm text-muted sm:text-base">
          Dán link video, nhận về file gốc chất lượng cao nhất — không watermark,
          miễn phí và chỉ mất vài giây.
        </p>

        <div className="mt-10 w-full">
          <UrlForm />
        </div>

        <ol className="mt-14 grid w-full grid-cols-1 gap-4 text-sm text-muted sm:grid-cols-3">
          <li className="rounded-xl2 border border-line bg-surface p-4">
            <span className="font-display font-semibold text-ink">Bước 1 — </span>
            Sao chép link video từ app TikTok, YouTube hoặc Douyin.
          </li>
          <li className="rounded-xl2 border border-line bg-surface p-4">
            <span className="font-display font-semibold text-ink">Bước 2 — </span>
            Dán vào ô phía trên và nhấn &quot;Tải xuống&quot;.
          </li>
          <li className="rounded-xl2 border border-line bg-surface p-4">
            <span className="font-display font-semibold text-ink">Bước 3 — </span>
            Chọn tải video MP4 hoặc âm thanh MP3.
          </li>
        </ol>

        <footer className="mt-16 text-center text-xs text-muted">
          Công cụ chỉ hỗ trợ tải video công khai. Vui lòng tôn trọng bản quyền
          của tác giả nội dung.
        </footer>
      </div>
    </main>
  );
}
