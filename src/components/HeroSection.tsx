import {
  ArrowRight,
  BookOpen,
  Building2,
  Cpu,
  HeartHandshake,
  Leaf,
  PawPrint,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Trophy,
  Users,
} from 'lucide-react';
import { CATEGORIES } from '../data/organizations';
import type { Category, InfoTopic } from '../types';

interface HeroSectionProps {
  selectedCategory: Category;
  onSelectCategory: (cat: Category) => void;
  onExploreClick: () => void;
  onOpenInfo: (topic: InfoTopic) => void;
  totalOrgs: number;
  totalSupporters: number;
  savedCount: number;
  showSavedOnly: boolean;
  onToggleSavedOnly: () => void;
}

const CATEGORY_ICON_MAP: Record<Category, typeof BookOpen> = {
  Tümü: Sparkles,
  Eğitim: BookOpen,
  Sağlık: Stethoscope,
  Çevre: Leaf,
  Spor: Trophy,
  Teknoloji: Cpu,
  Gençlik: Users,
  'Hayvan Hakları': PawPrint,
  'Afet Yardımı': ShieldAlert,
};

export function HeroSection({
  selectedCategory,
  onSelectCategory,
  onExploreClick,
  onOpenInfo,
  totalOrgs,
  totalSupporters,
  savedCount,
  showSavedOnly,
  onToggleSavedOnly,
}: HeroSectionProps) {
  return (
    <section className="relative bg-white border-b border-slate-200/80 overflow-hidden">
      {/* Subtle Every.org-inspired crisp emerald announcement line */}
      <div className="bg-[#059669] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-center text-xs sm:text-[13px] font-medium">
          <span>
            Konu.net ile doğrulanmış tüm vakıf ve derneklere %0 platform komisyonuyla ulaşın.
          </span>{' '}
          <button
            type="button"
            onClick={() => onOpenInfo('dogrulama')}
            className="underline underline-offset-2 font-semibold hover:text-emerald-100 transition-colors cursor-pointer"
          >
            Doğrulama kriterlerimiz
          </button>
        </div>
      </div>

      {/* Subtle ambient geometric surface */}
      <div className="relative">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.45]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 20%, rgba(16, 185, 129, 0.08), transparent 42%), radial-gradient(circle at 82% 24%, rgba(6, 182, 212, 0.08), transparent 40%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10">
          {/* Centered High-Trust Headline */}
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#059669] mb-3">
              Fikirden Etkiye · Bağımsız bir dünya mümkün
            </p>
            <h1
              className="text-[clamp(1.95rem,3.6vw,3.1rem)] font-extrabold tracking-tight text-[#0F172A] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Fikirden Etkiye: Güvenilir sosyal etki projelerini keşfet ve destekle.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Bağımsız bir dünya mümkün. Doğrulanmış vakıflara, derneklere ve topluluk projelerine tek bir merkezden ulaş.
            </p>
          </div>

          {/* Every.org-inspired Dual Pathway Action Cards */}
          <div className="mt-8 max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={onExploreClick}
              className="group flex items-center gap-4 text-left p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#059669] hover:shadow-sm transition-all cursor-pointer"
            >
              <span className="w-11 h-11 rounded-full bg-emerald-50 text-[#059669] flex items-center justify-center shrink-0 group-hover:bg-[#059669] group-hover:text-white transition-colors">
                <HeartHandshake className="w-5 h-5" strokeWidth={1.9} />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-bold text-[#0F172A]">Destekçiler İçin</span>
                <span className="block text-xs text-slate-500 mt-0.5 leading-snug">
                  Doğrulanmış {totalOrgs} proje · {totalSupporters.toLocaleString('tr-TR')} aktif destekçi
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#059669] shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onOpenInfo('kuruluslar')}
              className="group flex items-center gap-4 text-left p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#06B6D4] hover:shadow-sm transition-all cursor-pointer"
            >
              <span className="w-11 h-11 rounded-full bg-cyan-50 text-[#0891B2] flex items-center justify-center shrink-0 group-hover:bg-[#0891B2] group-hover:text-white transition-colors">
                <Building2 className="w-5 h-5" strokeWidth={1.9} />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-[15px] font-bold text-[#0F172A]">Kuruluşlar İçin</span>
                <span className="block text-xs text-slate-500 mt-0.5 leading-snug">
                  Projenizi ücretsiz listeleyin, şeffafça destekçilere ulaşın
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#0891B2] shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Horizontal Category Filter Pill Bar */}
          <div className="mt-9 pt-6 border-t border-slate-100">
            <div className="flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 flex-1"
                role="tablist"
                aria-label="Etki alanlarına göre filtrele"
              >
                {CATEGORIES.map((category) => {
                  const Icon = CATEGORY_ICON_MAP[category];
                  const isActive = !showSavedOnly && selectedCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        if (showSavedOnly) onToggleSavedOnly();
                        onSelectCategory(category);
                      }}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#0F172A] text-white shadow-sm'
                          : 'bg-slate-50 text-slate-700 border border-slate-200/80 hover:border-slate-300 hover:bg-white hover:text-[#0F172A]'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 ${isActive ? 'text-[#10B981]' : 'text-slate-500'}`}
                        strokeWidth={2}
                      />
                      <span>{category}</span>
                    </button>
                  );
                })}
              </div>

              {savedCount > 0 && (
                <button
                  type="button"
                  onClick={onToggleSavedOnly}
                  className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    showSavedOnly
                      ? 'bg-[#059669] text-white'
                      : 'bg-emerald-50 text-[#059669] hover:bg-emerald-100'
                  }`}
                >
                  <span>Kaydettiklerim</span>
                  <span className="tabular-nums">({savedCount})</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
