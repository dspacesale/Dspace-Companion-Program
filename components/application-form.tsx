'use client';

import Script from 'next/script';

export function ApplicationForm({ formId }: { formId: string }) {
  const formUrl = `https://tally.so/r/${formId}`;
  const embedUrl = `https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

  return (
    <section className="tally-panel" aria-label="Biểu mẫu gửi dự án">
      <p className="tally-demo-note">Bản demo để duyệt — vui lòng dùng thông tin thử nghiệm khi điền form.</p>
      <iframe
        src={embedUrl}
        data-tally-src={embedUrl}
        loading="lazy"
        width="100%"
        height="1100"
        title="Hồ sơ dự án Dspace"
        style={{ border: 0 }}
      />
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="afterInteractive"
        onReady={() => {
          const tallyWindow = window as Window & { Tally?: { loadEmbeds: () => void } };
          tallyWindow.Tally?.loadEmbeds();
        }}
      />
      <p className="tally-fallback">Nếu biểu mẫu chưa hiển thị, <a className="text-link" href={formUrl} target="_blank" rel="noreferrer">mở form trong tab mới ↗</a>.</p>
    </section>
  );
}
