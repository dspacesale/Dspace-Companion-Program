'use client';

import Script from 'next/script';

export function ApplicationForm({ formId }: { formId: string }) {
  const formUrl = `https://tally.so/r/${formId}`;
  const embedUrl = `https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

  return (
    <section className="tally-panel" aria-label="Project application form">
      <p className="tally-demo-note">Review demo — please use test information when completing the form.</p>
      <iframe
        src={embedUrl}
        data-tally-src={embedUrl}
        loading="lazy"
        width="100%"
        height="1100"
        title="Dspace project application"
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
      <p className="tally-fallback">If the form does not appear, <a className="text-link" href={formUrl} target="_blank" rel="noreferrer">open it in a new tab ↗</a>.</p>
    </section>
  );
}
