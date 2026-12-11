import { Studio } from 'sanity';
import config from '../../sanity.config.js';

export default function SanityStudio() {
  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#f5f8f9]"
      style={{ height: '100dvh', width: '100vw' }}
    >
      <header className="flex shrink-0 flex-col gap-2 border-b border-[#d7e5e9] bg-[#0e323a] px-4 py-2.5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0995c2] text-sm font-extrabold">O</span>
          <span className="text-sm font-bold tracking-wide">OxyFlo Content Studio</span>
        </div>
        <p className="text-xs leading-5 text-cyan-50 sm:text-right">
          Quick guide: edit your content, then click <strong className="text-white">Publish</strong> to show it on your website.
        </p>
      </header>
      <div className="min-h-0 flex-1" style={{ height: 'calc(100dvh - 52px)' }}>
        <Studio config={config} />
      </div>
    </div>
  );
}
