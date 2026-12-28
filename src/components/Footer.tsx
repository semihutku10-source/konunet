import type { InfoTopic } from '../types';
import { KonuLogo } from './BrandMark';

interface FooterProps {
  onOpenInfo: (topic: InfoTopic) => void;
  onNavigateHome: () => void;
}

const FOOTER_LINKS: { label: string; topic: InfoTopic }[] = [
  { label: 'Hakkımızda', topic: 'hakkimizda' },
  { label: 'Doğrulama Kriterleri', topic: 'dogrulama' },
  { label: 'Sıkça Sorulan Sorular', topic: 'sss' },
  { label: 'Gizlilik', topic: 'gizlilik' },
  { label: 'İletişim', topic: 'iletisim' },
];

export function Footer({ onOpenInfo, onNavigateHome }: FooterProps) {
  return (
    <footer className="bg-[#F8FAFC] border-t border-slate-200/80 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="self-start cursor-pointer focus:outline-none"
            >
              <KonuLogo size="sm" />
            </button>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
            <p className="text-sm text-slate-600">
              Konu.net — Bağımsız bir dünya mümkün.
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600"
            aria-label="Alt bilgi bağlantıları"
          >
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.topic}
                type="button"
                onClick={() => onOpenInfo(link.topic)}
                className="hover:text-[#0F172A] transition-colors whitespace-nowrap cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>© 2026 Konu.net. Tüm hakları saklıdır.</p>
          <p>Fikirden Etkiye · %0 Platform Komisyonu</p>
        </div>
      </div>
    </footer>
  );
}
