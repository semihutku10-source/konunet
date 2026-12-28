import { ArrowRight, Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import type { InfoTopic } from '../types';

interface HowItWorksSectionProps {
  onOpenSubmitProject: () => void;
  onOpenInfo: (topic: InfoTopic) => void;
}

const STEPS = [
  {
    number: '1. Keşfet',
    icon: Compass,
    title: 'İhtiyaca ve ilgi alanına göre filtrele',
    description:
      'Eğitimden çevreye, sağlıktan afet yardımına kadar Türkiye genelindeki bağımsız vakıf, dernek ve topluluk projelerini tek yerden inceleyin.',
  },
  {
    number: '2. Doğrula',
    icon: ShieldCheck,
    title: 'Şeffaf etki raporlarını karşılaştır',
    description:
      'Resmi kuruluş kayıtları, dönemsel saha güncellemeleri ve ölçülebilir etki verileriyle kararınızı güvenle verin.',
  },
  {
    number: '3. Etki Yarat',
    icon: HeartHandshake,
    title: 'Komisyonsuz, doğrudan destek ol',
    description:
      'Tek seferlik veya aylık düzenli katkı sağlayın ya da doğrudan kurumun resmi sayfasına yönlendirilerek fikirden etkiye ortak olun.',
  },
];

export function HowItWorksSection({ onOpenSubmitProject, onOpenInfo }: HowItWorksSectionProps) {
  return (
    <section
      id="nasil-calisir"
      className="bg-white border-t border-slate-200/80 py-16 sm:py-20 scroll-mt-[68px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#059669] mb-2">
            Şeffaf ve Bağımsız Altyapı
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
            Konu.net nasıl çalışır?
          </h2>
          <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">
            Destekçiler ile gerçek etki üreten kuruluşlar arasında hızlı, sade ve komisyonsuz bir köprü kuruyoruz.
          </p>
        </div>

        {/* 3 Clean Horizontal Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-6 sm:p-7 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#059669]">
                    <Icon className="w-5 h-5" strokeWidth={1.9} />
                  </span>
                  <span className="text-xs font-bold text-slate-500">{step.number}</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] tracking-tight">{step.title}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>

        {/* For Organizations Callout */}
        <div className="mt-12 rounded-2xl bg-[#0F172A] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#10B981] mb-2">
              Vakıf, Dernek ve Topluluklar İçin
            </p>
            <h3 className="text-2xl font-bold tracking-tight">
              Sosyal etki projenizi Konu.net’te ücretsiz yayınlayın.
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
              Doğrulama sürecini tamamlayan kuruluşlar, hikaye, etki metrikleri ve saha güncellemelerini binlerce duyarlı destekçiyle komisyonsuz paylaşabilir.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSubmitProject}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#10B981] hover:bg-[#059669] text-[#0F172A] hover:text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              Proje Ekle
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('dogrulama')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-700 hover:border-slate-500 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              Doğrulama Kriterleri
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
