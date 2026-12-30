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

const MOSAIC_IMAGES = [
  {
    src: '/src/assets/images/konu_egitim_cover_1798464915656.jpg',
    alt: 'Köy okulunda eğitim desteği',
    crop: 'object-center',
  },
  {
    src: '/src/assets/images/konu_cevre_cover_1798464916645.jpg',
    alt: 'Gönüllülerle fidan dikimi',
    crop: 'object-center',
  },
  {
    src: '/src/assets/images/konu_saglik_cover_1798464916711.jpg',
    alt: 'Mobil sağlık ekibi',
    crop: 'object-center',
  },
  {
    src: '/src/assets/images/konu_teknoloji_cover_1798464916699.jpg',
    alt: 'Gençler için teknoloji atölyesi',
    crop: 'object-center',
  },
  {
    src: '/src/assets/images/konu_hayvan_cover_1798464916738.jpg',
    alt: 'Sokak hayvanları bakım alanı',
    crop: 'object-center',
  },
  {
    src: '/src/assets/images/konu_afet_cover_1798464916723.jpg',
    alt: 'Afet dayanışma gönüllüleri',
    crop: 'object-[50%_88%] scale-[1.28] origin-bottom',
  },
];

const CATEGORY_STYLE_MAP: Record<
  Category,
  {
    icon: typeof BookOpen;
    iconColor: string;
    hoverBorder: string;
    activeBg: string;
  }
> = {
  Tümü: {
    icon: Sparkles,
    iconColor: 'text-[#059669]',
    hoverBorder: 'hover:border-emerald-300',
    activeBg: 'bg-[#0F172A] text-white border-[#0F172A]',
  },
  Eğitim: {
    icon: BookOpen,
    iconColor: 'text-indigo-600',
    hoverBorder: 'hover:border-indigo-300',
    activeBg: 'bg-indigo-600 text-white border-indigo-600',
  },
  Sağlık: {
    icon: Stethoscope,
    iconColor: 'text-cyan-600',
    hoverBorder: 'hover:border-cyan-300',
    activeBg: 'bg-cyan-600 text-white border-cyan-600',
  },
  Çevre: {
    icon: Leaf,
    iconColor: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-300',
    activeBg: 'bg-emerald-600 text-white border-emerald-600',
  },
  Spor: {
    icon: Trophy,
    iconColor: 'text-teal-600',
    hoverBorder: 'hover:border-teal-300',
    activeBg: 'bg-teal-600 text-white border-teal-600',
  },
  Teknoloji: {
    icon: Cpu,
    iconColor: 'text-sky-600',
    hoverBorder: 'hover:border-sky-300',
    activeBg: 'bg-sky-600 text-white border-sky-600',
  },
  Gençlik: {
    icon: Users,
    iconColor: 'text-violet-600',
    hoverBorder: 'hover:border-violet-300',
    activeBg: 'bg-violet-600 text-white border-violet-600',
  },
  'Hayvan Hakları': {
    icon: PawPrint,
    iconColor: 'text-amber-600',
    hoverBorder: 'hover:border-amber-300',
    activeBg: 'bg-amber-600 text-white border-amber-600',
  },
  'Afet Yardımı': {
    icon: ShieldAlert,
    iconColor: 'text-rose-600',
    hoverBorder: 'hover:border-rose-300',
    activeBg: 'bg-rose-600 text-white border-rose-600',
  },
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
    <section className="relative border-b border-slate-200/80 overflow-hidden bg-white">
      {/* Vibrant Announcement Strip (Every.org signature) */}
      <div className="bg-gradient-to-r from-[#059669] via-[#0D9488] to-[#0891B2] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 text-center text-xs sm:text-[13px] font-medium">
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

      {/* Colorful Photographic Mosaic Banner + Floating White Hero Card (Every.org style) */}
      <div className="relative bg-[#0F172A] overflow-hidden">
        {/* Background 6-Photo Mosaic */}
        <div
          className="absolute inset-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1 opacity-85"
          aria-hidden="true"
        >
          {MOSAIC_IMAGES.map((img) => (
            <div key={img.src} className="relative h-full w-full overflow-hidden bg-slate-800">
              <img
                src={img.src}
                alt=""
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${img.crop}`}
              />
            </div>
          ))}
        </div>

        {/* Rich Multi-Tone Color Scrim for Warmth & Contrast */}
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[#0F172A]/75 via-[#065F46]/55 to-[#0E7490]/65"
          aria-hidden="true"
        />

        {/* Floating Crisp White Focal Card */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 lg:py-14">
          <div className="rounded-3xl bg-white/[0.97] backdrop-blur-sm shadow-2xl shadow-slate-950/25 border border-white/80 p-6 sm:p-9 lg:p-11">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Left: Bold Headline & Two-Tone Every.org-Style Tagline */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <h1
                  className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-extrabold tracking-tight text-[#0F172A] leading-[1.14]"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="bg-gradient-to-r from-[#059669] to-[#0891B2] bg-clip-text text-transparent">
                    Fikirden Etkiye:
                  </span>{' '}
                  Güvenilir sosyal etki projelerini keşfet ve destekle.
                </h1>
                <p className="mt-3 text-lg sm:text-xl font-bold text-[#B45309]">
                  Bağımsız bir dünya mümkün.
                </p>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Doğrulanmış vakıflara, derneklere ve topluluk projelerine tek bir merkezden ulaşın, doğrudan etkiye ortak olun.
                </p>
              </div>

              {/* Right: Colorful Dual Pathway Pills */}
              <div className="lg:col-span-5 flex flex-col gap-3.5">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="group flex items-center gap-4 text-left p-4 rounded-2xl bg-gradient-to-r from-emerald-50/90 to-white border-2 border-[#10B981] hover:bg-emerald-50 hover:shadow-md transition-all cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-full bg-[#059669] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <HeartHandshake className="w-6 h-6" strokeWidth={1.9} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-base font-extrabold text-[#047857]">
                      Destekçiler İçin
                    </span>
                    <span className="block text-xs text-slate-600 mt-0.5 leading-snug tabular-nums">
                      Doğrulanmış {totalOrgs} proje · {totalSupporters.toLocaleString('tr-TR')} aktif destekçi
                    </span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-[#059669] shrink-0 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenInfo('kuruluslar')}
                  className="group flex items-center gap-4 text-left p-4 rounded-2xl bg-gradient-to-r from-cyan-50/90 to-white border-2 border-[#06B6D4] hover:bg-cyan-50 hover:shadow-md transition-all cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-full bg-[#0891B2] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <Building2 className="w-6 h-6" strokeWidth={1.9} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-base font-extrabold text-[#0E7490]">
                      Kuruluşlar İçin
                    </span>
                    <span className="block text-xs text-slate-600 mt-0.5 leading-snug">
                      Projenizi ücretsiz listeleyin, şeffafça destekçilere ulaşın
                    </span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-[#0891B2] shrink-0 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Colorful Horizontal Category Filter Pill Bar */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 flex-1"
              role="tablist"
              aria-label="Etki alanlarına göre filtrele"
            >
              {CATEGORIES.map((category) => {
                const style = CATEGORY_STYLE_MAP[category];
                const Icon = style.icon;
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
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                      isActive
                        ? `${style.activeBg} shadow-sm`
                        : `bg-slate-50/90 text-slate-700 border-slate-200 hover:bg-white hover:text-[#0F172A] ${style.hoverBorder}`
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${isActive ? 'text-white' : style.iconColor}`}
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
                className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  showSavedOnly
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-rose-50 text-rose-700 border border-rose-200/80 hover:bg-rose-100'
                }`}
              >
                <span>Kaydettiklerim</span>
                <span className="tabular-nums">({savedCount})</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
