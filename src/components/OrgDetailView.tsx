import { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  ExternalLink,
  Heart,
  MapPin,
  Share2,
  ShieldCheck,
  ThumbsUp,
} from 'lucide-react';
import type { Organization } from '../types';
import { EditorialCover, OrgAvatar } from './BrandMark';

interface OrgDetailViewProps {
  org: Organization;
  isSaved: boolean;
  onToggleSave: (orgId: string) => void;
  onBack: () => void;
  onStartSupport: (
    org: Organization,
    amount: number,
    frequency: 'Tek Seferlik' | 'Aylık Düzenli'
  ) => void;
  onShare: (org: Organization) => void;
  onLikeNote: (orgId: string, noteId: string) => void;
}

type MobileTab = 'genel' | 'guncellemeler' | 'destekciler';

const PRESET_AMOUNTS = [100, 250, 500, 1000];

export function OrgDetailView({
  org,
  isSaved,
  onToggleSave,
  onBack,
  onStartSupport,
  onShare,
  onLikeNote,
}: OrgDetailViewProps) {
  const [frequency, setFrequency] = useState<'Tek Seferlik' | 'Aylık Düzenli'>('Tek Seferlik');
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(250);
  const [customAmount, setCustomAmount] = useState<string>('750');
  const [likedNoteIds, setLikedNoteIds] = useState<string[]>([]);
  const [mobileTab, setMobileTab] = useState<MobileTab>('genel');

  const effectiveAmount =
    selectedPreset === 'custom'
      ? Math.max(25, Number(customAmount.replace(/[^0-9]/g, '')) || 0)
      : selectedPreset;

  const handleSupportSubmit = () => {
    const safeAmount = effectiveAmount >= 25 ? effectiveAmount : 100;
    onStartSupport(org, safeAmount, frequency);
  };

  const handleNoteLike = (noteId: string) => {
    if (likedNoteIds.includes(noteId)) return;
    setLikedNoteIds((prev) => [...prev, noteId]);
    onLikeNote(org.id, noteId);
  };

  return (
    <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 pt-0 sm:pt-6 lg:pt-8 pb-24 lg:pb-10">
      {/* Desktop Back Navigation */}
      <button
        type="button"
        onClick={onBack}
        className="hidden lg:inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F172A] mb-5 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Tüm Projelere Dön
      </button>

      {/* Mobile Native-Style Hero Cover + Overlapping Profile Card */}
      <div className="lg:hidden bg-white border-b border-slate-200/90 sm:rounded-2xl sm:border sm:overflow-hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
          <EditorialCover org={org} />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-950/65 via-slate-950/25 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/35 to-transparent pointer-events-none" />

          {/* Floating Overlay Actions */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onBack}
              aria-label="Tüm projelere dön"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full bg-slate-950/55 backdrop-blur-md text-white text-sm font-semibold active:scale-95 transition-transform cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Geri</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onShare(org)}
                aria-label="Paylaş"
                className="w-11 h-11 rounded-full bg-slate-950/55 backdrop-blur-md text-white flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggleSave(org.id)}
                aria-label={isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
                aria-pressed={isSaved}
                className={`w-11 h-11 rounded-full backdrop-blur-md flex items-center justify-center active:scale-95 transition-all cursor-pointer ${
                  isSaved
                    ? 'bg-white text-[#E11D48] shadow-sm'
                    : 'bg-slate-950/55 text-white'
                }`}
              >
                <Heart className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>

        {/* Overlapping Circular Logo + Mobile Profile Info */}
        <div className="relative px-4 sm:px-6 pt-11 pb-5">
          <div className="absolute -top-9 left-4 sm:left-6">
            <OrgAvatar org={org} size="lg" className="w-[72px] h-[72px] text-xl ring-white shadow-md" />
          </div>

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h1 className="text-[22px] sm:text-2xl font-extrabold text-[#0F172A] leading-tight tracking-tight">
                  {org.name}
                </h1>
                {org.verified && (
                  <span
                    className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#059669]"
                    title="Doğrulanmış Kuruluş"
                  >
                    <BadgeCheck className="w-[18px] h-[18px]" strokeWidth={2.2} />
                    <span>Doğrulanmış</span>
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {org.tagline}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                <span className="font-semibold text-[#0F172A]">{org.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {org.city}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {org.foundedYear}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-semibold text-[#059669]">
                  {org.supportersCount.toLocaleString('tr-TR')} destekçi
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Section Switcher Tabs */}
          <div
            className="mt-5 grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100"
            role="tablist"
            aria-label="Proje detay bölümleri"
          >
            {(
              [
                { id: 'genel', label: 'Genel' },
                { id: 'guncellemeler', label: `Güncel (${org.updates.length})` },
                { id: 'destekciler', label: `Notlar (${org.supporterNotes.length})` },
              ] as const
            ).map((tab) => {
              const active = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileTab(tab.id)}
                  className={`min-h-[40px] px-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer tabular-nums ${
                    active
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Every.org-inspired Profile Header Card */}
      <div className="hidden lg:block bg-white rounded-2xl border border-slate-200/90 p-7 mb-6">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-5 min-w-0">
            <OrgAvatar org={org} size="lg" className="ring-slate-100" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
                  {org.name}
                </h1>
                {org.verified && (
                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]"
                    title="Bağımsız olarak doğrulandı"
                  >
                    <BadgeCheck className="w-5 h-5" strokeWidth={2.2} />
                    Doğrulanmış
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-[15px] text-slate-600 max-w-2xl leading-relaxed">
                {org.tagline}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                <span className="font-semibold text-[#0F172A]">{org.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {org.city}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Kuruluş {org.foundedYear}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-medium text-slate-700">
                  {org.supportersCount.toLocaleString('tr-TR')} destekçi
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onShare(org)}
              aria-label="Paylaş"
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#059669] hover:border-[#059669] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(org.id)}
              aria-label={isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
              aria-pressed={isSaved}
              className={`inline-flex items-center gap-1.5 h-10 px-4 rounded-full border text-sm font-medium transition-colors cursor-pointer ${
                isSaved
                  ? 'border-rose-200 bg-rose-50 text-[#E11D48]'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Heart className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
              <span className="tabular-nums">{org.likesCount + (isSaved ? 1 : 0)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start px-4 sm:px-0 mt-4 sm:mt-6 lg:mt-0">
        {/* Left Column: Cover (desktop), Impact Metrics, Mission Story, Updates */}
        <div className="lg:col-span-8 space-y-4 sm:space-y-6">
          {/* Desktop Large Cover Image */}
          <div className="hidden lg:block rounded-2xl overflow-hidden border border-slate-200/90 bg-white aspect-video">
            <EditorialCover org={org} />
          </div>

          {/* Transparent Impact Metrics */}
          <section
            aria-label="Şeffaf etki göstergeleri"
            className={mobileTab === 'genel' ? 'block' : 'hidden lg:block'}
          >
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
              {org.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-5 flex flex-col justify-between"
                >
                  <p
                    className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#0F172A] tabular-nums tracking-tight leading-none"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {metric.value}
                  </p>
                  <p className="text-[11px] sm:text-sm font-semibold text-[#059669] mt-1.5 leading-snug">
                    {metric.label}
                  </p>
                  <p className="hidden sm:block text-xs text-slate-500 mt-0.5">{metric.context}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Misyon & Hikaye */}
          <section
            className={`bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-8 ${
              mobileTab === 'genel' ? 'block' : 'hidden lg:block'
            }`}
          >
            <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight mb-3 sm:mb-4">
              Misyon ve Hikaye
            </h2>
            <div className="space-y-3.5 text-[15px] sm:text-base text-slate-700 leading-relaxed max-w-[68ch]">
              {org.missionStory.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 pt-4 sm:mt-6 sm:pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-500">
                <span className="font-medium text-slate-700">Etki Alanları:</span>
                {[org.category, ...org.secondaryTags].map((tag, idx, arr) => (
                  <span key={tag} className="inline-flex items-center gap-2">
                    <span>{tag}</span>
                    {idx < arr.length - 1 && <span aria-hidden="true">·</span>}
                  </span>
                ))}
              </div>
              <a
                href={org.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0891B2] hover:text-[#0E7490] transition-colors self-start sm:self-auto"
              >
                Resmi Sayfayı Ziyaret Et
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </section>

          {/* Son Güncellemeler */}
          <section
            className={`bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-8 ${
              mobileTab === 'guncellemeler' ? 'block' : 'hidden lg:block'
            }`}
          >
            <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight mb-4 sm:mb-5">
              Son Güncellemeler
            </h2>
            <div className="divide-y divide-slate-100">
              {org.updates.map((upd) => (
                <article key={upd.id} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-xs font-medium text-slate-500 mb-1">{upd.date}</p>
                  <h3 className="text-[15px] sm:text-base font-bold text-[#0F172A] leading-snug">
                    {upd.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{upd.summary}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Verification Metadata Footer */}
          <section
            className={`rounded-2xl bg-[#F1F5F9] border border-slate-200/80 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              mobileTab === 'genel' ? 'flex' : 'hidden lg:flex'
            }`}
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#0F172A]">
                  Doğrulama Kaydı: <span className="tabular-nums">{org.verificationCode}</span>
                </p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  Örnek demo verisidir. Gerçek yayın ortamında VGM/DERBİS belgeleri ve yıllık faaliyet raporları periyodik olarak denetlenir.
                </p>
              </div>
            </div>
            <div className="text-xs font-semibold text-slate-700 whitespace-nowrap tabular-nums pl-8 sm:pl-0">
              Toplam Katkı: {org.totalRaisedLabel}
            </div>
          </section>
        </div>

        {/* Right Column: Support Card (visible on Genel tab on mobile, always sticky on desktop) + Supporter Notes */}
        <aside className="lg:col-span-4 space-y-4 sm:space-y-6 lg:sticky lg:top-[88px]">
          <div
            className={`bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 ${
              mobileTab === 'genel' ? 'block' : 'hidden lg:block'
            }`}
          >
            <h2 className="text-lg font-bold text-[#0F172A] tracking-tight mb-4">
              {org.shortName}’e Destek Ol
            </h2>

            {/* Segmented Toggle: Tek Seferlik / Aylık Düzenli */}
            <div
              className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 mb-4 sm:mb-5"
              role="radiogroup"
              aria-label="Destek sıklığı"
            >
              {(['Tek Seferlik', 'Aylık Düzenli'] as const).map((option) => {
                const active = frequency === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setFrequency(option)}
                    className={`min-h-[42px] sm:min-h-[38px] px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {/* Preset Amount Pills */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {PRESET_AMOUNTS.map((amount) => {
                const active = selectedPreset === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setSelectedPreset(amount)}
                    className={`min-h-[44px] px-2 rounded-xl text-sm font-semibold tabular-nums border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#059669] bg-emerald-50 text-[#047857]'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {amount.toLocaleString('tr-TR')} ₺
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSelectedPreset('custom')}
                className={`col-span-2 min-h-[44px] px-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                  selectedPreset === 'custom'
                    ? 'border-[#059669] bg-emerald-50 text-[#047857]'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                Özel Tutar
              </button>
            </div>

            {/* Custom Amount Input */}
            {selectedPreset === 'custom' && (
              <div className="mb-4">
                <label
                  htmlFor="custom-amount"
                  className="block text-xs font-medium text-slate-600 mb-1.5"
                >
                  Destek Tutarı (TL)
                </label>
                <div className="relative">
                  <input
                    id="custom-amount"
                    type="text"
                    inputMode="numeric"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="Örn: 750"
                    className="w-full h-11 px-4 pr-10 rounded-xl border border-slate-300 text-base font-semibold text-[#0F172A] tabular-nums focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">
                    ₺
                  </span>
                </div>
              </div>
            )}

            {/* Payment / Redirect Note */}
            <p className="text-xs text-slate-500 leading-relaxed mb-4 sm:mb-5">
              Güvenli ödeme veya resmi kurum sayfasına doğrudan yönlendirme
            </p>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={handleSupportSubmit}
              className="w-full min-h-[48px] px-5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold transition-colors shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
            >
              Şimdi Destek Ol
              {effectiveAmount >= 25 ? ` · ${effectiveAmount.toLocaleString('tr-TR')} ₺` : ''}
            </button>

            {/* Secondary Share Button */}
            <button
              type="button"
              onClick={() => onShare(org)}
              className="w-full mt-2.5 min-h-[44px] px-5 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-[#0F172A] text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              Paylaş
            </button>

            {/* Trust Summary */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <BadgeCheck className="w-4 h-4 text-[#059669]" />
                Doğrulanmış Kuruluş
              </span>
              <span className="font-semibold text-[#0F172A]">%0 Platform Komisyonu</span>
            </div>
          </div>

          {/* Every.org-style Supporter Notes Card */}
          <div
            className={`bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 ${
              mobileTab === 'destekciler' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-[#0F172A]">Destekçi Notları</h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {org.supporterNotes.length} mesaj
              </span>
            </div>

            {org.supporterNotes.length === 0 ? (
              <p className="text-sm text-slate-500">
                İlk destek notunu bırakan siz olun.
              </p>
            ) : (
              <div className="space-y-4 divide-y divide-slate-100">
                {org.supporterNotes.map((note) => {
                  const hasLiked = likedNoteIds.includes(note.id);
                  return (
                    <div key={note.id} className="pt-4 first:pt-0">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-9 h-9 rounded-full text-white text-xs font-semibold flex items-center justify-center shrink-0"
                          style={{ backgroundColor: note.avatarBg }}
                        >
                          {note.initials}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#0F172A] truncate">
                            {note.name}
                          </p>
                          <p className="text-[11px] text-slate-500 tabular-nums">
                            {note.amount.toLocaleString('tr-TR')} ₺ · {note.frequency} · {note.date}
                          </p>
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                        {note.message}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleNoteLike(note.id)}
                        className={`mt-2 min-h-[36px] inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          hasLiked ? 'text-[#059669]' : 'text-slate-500 hover:text-[#0F172A]'
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span className="tabular-nums">{note.likes}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Compact Sticky Mobile Action Bar (thumb-friendly, respects mobile height budget) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-slate-500 leading-none truncate">
              {frequency}
            </p>
            <p className="text-sm font-extrabold text-[#0F172A] tabular-nums mt-0.5 leading-tight">
              {effectiveAmount >= 25 ? `${effectiveAmount.toLocaleString('tr-TR')} ₺` : '100 ₺'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSupportSubmit}
            className="min-h-[40px] px-6 rounded-full bg-[#059669] active:bg-[#047857] text-white text-sm font-bold whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
          >
            Şimdi Destek Ol
          </button>
        </div>
      </div>
    </div>
  );
}
