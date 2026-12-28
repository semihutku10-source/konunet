import { useState, type FormEvent } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  LogOut,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CATEGORIES, VERIFICATION_POINTS } from '../data/organizations';
import type { Category, DemoUser, InfoTopic, Organization, SupportRecord } from '../types';
import { OrgAvatar } from './BrandMark';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
  maxWidth = 'max-w-lg',
}: ModalShellProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-white border-b border-slate-100">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-[#0F172A] tracking-tight">{title}</h2>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

/* ---------------- 1. SUPPORT / DONATION MODAL ---------------- */

interface SupportModalProps {
  org: Organization;
  initialAmount: number;
  initialFrequency: 'Tek Seferlik' | 'Aylık Düzenli';
  currentUser: DemoUser | null;
  onClose: () => void;
  onComplete: (payload: {
    orgId: string;
    amount: number;
    frequency: 'Tek Seferlik' | 'Aylık Düzenli';
    method: 'card' | 'redirect';
    donorName: string;
    message: string;
  }) => void;
}

const QUICK_AMOUNTS = [100, 250, 500, 1000];

export function SupportModal({
  org,
  initialAmount,
  initialFrequency,
  currentUser,
  onClose,
  onComplete,
}: SupportModalProps) {
  const [frequency, setFrequency] = useState<'Tek Seferlik' | 'Aylık Düzenli'>(initialFrequency);
  const [amount, setAmount] = useState<number>(initialAmount);
  const [customInput, setCustomInput] = useState<string>(String(initialAmount));
  const [method, setMethod] = useState<'card' | 'redirect'>('card');
  const [donorName, setDonorName] = useState<string>(currentUser?.name ?? '');
  const [email, setEmail] = useState<string>(currentUser?.email ?? '');
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (amount < 25) {
      setError('Lütfen en az 25 ₺ destek tutarı girin.');
      return;
    }
    if (!donorName.trim()) {
      setError('Lütfen ad soyad bilginizi girin.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    setError('');
    onComplete({
      orgId: org.id,
      amount,
      frequency,
      method,
      donorName: donorName.trim(),
      message: message.trim(),
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <ModalShell title="Teşekkür ederiz" subtitle={org.name} onClose={onClose}>
        <div className="text-center py-3">
          <span className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-[#059669] flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8" strokeWidth={2} />
          </span>
          <h3 className="text-xl font-extrabold text-[#0F172A] tracking-tight">
            Destek kaydınız oluşturuldu
          </h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
            <strong className="text-[#0F172A] tabular-nums">
              {amount.toLocaleString('tr-TR')} ₺ ({frequency})
            </strong>{' '}
            tutarındaki {method === 'redirect' ? 'resmi sayfa yönlendirme' : 'destek'} kaydınız{' '}
            <strong className="text-[#0F172A]">{org.shortName}</strong> için eklendi.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Not: Bu bir önizleme demo akışıdır; kartınızdan gerçek bir çekim yapılmamıştır.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-2.5 justify-center">
            {method === 'redirect' && (
              <a
                href={org.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-200 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                Resmi Sayfayı Aç
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold cursor-pointer"
            >
              Tamam
            </button>
          </div>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell
      title="Destek Akışı"
      subtitle="Doğrulanmış kuruluş · %0 platform komisyonu"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Selected Organization Summary */}
        <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <OrgAvatar org={org} size="sm" className="ring-white" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5 truncate">
              <span className="truncate">{org.name}</span>
              {org.verified && <BadgeCheck className="w-4 h-4 text-[#059669] shrink-0" />}
            </p>
            <p className="text-xs text-slate-500">
              {org.category} · {org.city}
            </p>
          </div>
        </div>

        {/* Frequency Toggle */}
        <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100">
          {(['Tek Seferlik', 'Aylık Düzenli'] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setFrequency(opt)}
              className={`py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                frequency === opt
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Amount Selection */}
        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-2">Tutar Seçin</span>
          <div className="grid grid-cols-4 gap-2 mb-2.5">
            {QUICK_AMOUNTS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setAmount(val);
                  setCustomInput(String(val));
                }}
                className={`py-2 rounded-xl text-sm font-semibold tabular-nums border transition-colors cursor-pointer ${
                  amount === val
                    ? 'border-[#059669] bg-emerald-50 text-[#047857]'
                    : 'border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {val.toLocaleString('tr-TR')} ₺
              </button>
            ))}
          </div>
          <div className="relative">
            <input
              type="text"
              inputMode="numeric"
              value={customInput}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^0-9]/g, '');
                setCustomInput(digits);
                setAmount(Number(digits) || 0);
              }}
              placeholder="Özel tutar girin"
              aria-label="Destek tutarı TL"
              className="w-full h-11 px-4 pr-10 rounded-xl border border-slate-300 text-sm font-semibold text-[#0F172A] tabular-nums focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">
              ₺
            </span>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-2">Destek Yöntemi</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setMethod('card')}
              className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                method === 'card'
                  ? 'border-[#059669] bg-emerald-50/60'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <CreditCard className="w-4 h-4 text-[#059669] shrink-0" />
              <span>
                <span className="block text-xs font-bold text-[#0F172A]">Güvenli Ödeme (Demo)</span>
                <span className="block text-[11px] text-slate-500">Hızlı destek kaydı</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMethod('redirect')}
              className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                method === 'redirect'
                  ? 'border-[#0891B2] bg-cyan-50/60'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <ExternalLink className="w-4 h-4 text-[#0891B2] shrink-0" />
              <span>
                <span className="block text-xs font-bold text-[#0F172A]">Resmi Kurum Sayfası</span>
                <span className="block text-[11px] text-slate-500">Doğrudan yönlendirme</span>
              </span>
            </button>
          </div>
        </div>

        {/* Donor Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="donor-name" className="block text-xs font-semibold text-slate-700 mb-1">
              Ad Soyad *
            </label>
            <input
              id="donor-name"
              type="text"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="Örn: Deniz Yılmaz"
              className="w-full h-10 px-3.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
            />
          </div>
          <div>
            <label htmlFor="donor-email" className="block text-xs font-semibold text-slate-700 mb-1">
              E-posta (isteğe bağlı)
            </label>
            <input
              id="donor-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@eposta.com"
              className="w-full h-10 px-3.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
            />
          </div>
        </div>

        {/* Optional Note */}
        <div>
          <label htmlFor="donor-note" className="block text-xs font-semibold text-slate-700 mb-1">
            Destek Mesajınız (isteğe bağlı)
          </label>
          <textarea
            id="donor-note"
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Kuruluşa ve topluluğa kısa bir not bırakın..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] resize-none focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
          />
        </div>

        {error && (
          <p className="text-xs font-medium text-rose-600" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full py-3.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold transition-colors cursor-pointer"
        >
          {method === 'redirect'
            ? 'Kaydet ve Resmi Sayfaya Geç'
            : `${amount.toLocaleString('tr-TR')} ₺ · ${frequency} Destek Ol`}
        </button>

        <p className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
          Güvenli demo akışı · Gerçek ödeme alınmaz
        </p>
      </form>
    </ModalShell>
  );
}

/* ---------------- 2. SUBMIT PROJECT MODAL ---------------- */

interface SubmitProjectModalProps {
  onClose: () => void;
  onAddProject: (org: Organization) => void;
}

const SELECTABLE_CATEGORIES = CATEGORIES.filter(
  (c): c is Exclude<Category, 'Tümü'> => c !== 'Tümü'
);

export function SubmitProjectModal({ onClose, onAddProject }: SubmitProjectModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Exclude<Category, 'Tümü'>>('Eğitim');
  const [city, setCity] = useState('');
  const [tagline, setTagline] = useState('');
  const [story, setStory] = useState('');
  const [officialUrl, setOfficialUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !city.trim() || !tagline.trim()) {
      setError('Lütfen kuruluş adı, şehir ve kısa misyon alanlarını doldurun.');
      return;
    }

    const words = name.trim().split(/\s+/);
    const monogram =
      words.length >= 2
        ? `${words[0][0]}${words[1][0]}`.toUpperCase()
        : name.trim().slice(0, 2).toUpperCase();
    const slug = `${name
      .toLowerCase()
      .replace(/[^a-z0-9ğüşıöç]+/gi, '-')
      .replace(/^-|-$/g, '')}-${Date.now()}`;

    const newOrg: Organization = {
      id: slug,
      slug,
      name: name.trim(),
      shortName: name.trim(),
      tagline: tagline.trim(),
      summary: tagline.trim(),
      missionStory: story.trim()
        ? story.trim().split('\n').filter(Boolean)
        : [tagline.trim(), 'Topluluk tarafından Konu.net üzerinden paylaşılan sosyal etki girişimi.'],
      category,
      secondaryTags: [category, city.trim()],
      city: city.trim(),
      foundedYear: new Date().getFullYear(),
      verificationCode: 'INC-2026-YENI',
      verified: false,
      coverArtVariant: 'custom',
      logoMonogram: monogram,
      logoBg: '#0F172A',
      logoText: '#10B981',
      cardTint: '#F1F5F9',
      supportersCount: 1,
      likesCount: 1,
      totalRaisedLabel: 'Yeni Proje',
      officialUrl: officialUrl.trim() || 'https://konu.net',
      metrics: [
        { value: 'Yeni', label: 'Başvuru Durumu', context: 'Doğrulama incelemesinde' },
        { value: city.trim(), label: 'Faaliyet Şehri', context: 'Yerel etki alanı' },
        { value: '%0', label: 'Platform Komisyonu', context: 'Doğrudan erişim' },
      ],
      updates: [
        {
          id: `upd-${Date.now()}`,
          date: 'Bugün',
          title: 'Proje Konu.net keşif listesine eklendi',
          summary:
            'İlk değerlendirme sonrası doğrulama rozeti tanımlanacaktır. Detaylar ve iletişim bilgileri güncellendi.',
        },
      ],
      supporterNotes: [],
      userSubmitted: true,
    };

    onAddProject(newOrg);
    onClose();
  };

  return (
    <ModalShell
      title="Yeni Proje veya Kuruluş Ekle"
      subtitle="Ücretsiz başvuru · Konu.net keşif ağında hemen yer alın"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="org-name" className="block text-xs font-semibold text-slate-700 mb-1">
            Kuruluş / Proje Adı *
          </label>
          <input
            id="org-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Örn: Ege Temiz Kıyı Derneği"
            className="w-full h-10 px-3.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="org-cat" className="block text-xs font-semibold text-slate-700 mb-1">
              Etki Alanı
            </label>
            <select
              id="org-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as Exclude<Category, 'Tümü'>)}
              className="w-full h-10 px-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] bg-white focus:border-[#059669] focus:outline-none"
            >
              {SELECTABLE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="org-city" className="block text-xs font-semibold text-slate-700 mb-1">
              Şehir *
            </label>
            <input
              id="org-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Örn: İzmir"
              className="w-full h-10 px-3.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
            />
          </div>
        </div>

        <div>
          <label htmlFor="org-tagline" className="block text-xs font-semibold text-slate-700 mb-1">
            Kısa Misyon Özeti (1-2 cümle) *
          </label>
          <input
            id="org-tagline"
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="Projenin yarattığı somut etkiyi kısaca anlatın"
            className="w-full h-10 px-3.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
          />
        </div>

        <div>
          <label htmlFor="org-story" className="block text-xs font-semibold text-slate-700 mb-1">
            Misyon ve Hikaye (isteğe bağlı)
          </label>
          <textarea
            id="org-story"
            rows={3}
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder="Hedef kitle, faaliyet planı ve şeffaflık bilgilerinizi paylaşabilirsiniz..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] resize-none focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
          />
        </div>

        <div>
          <label htmlFor="org-url" className="block text-xs font-semibold text-slate-700 mb-1">
            Resmi Web Sitesi (isteğe bağlı)
          </label>
          <input
            id="org-url"
            type="url"
            value={officialUrl}
            onChange={(e) => setOfficialUrl(e.target.value)}
            placeholder="https://kurulusunuz.org.tr"
            className="w-full h-10 px-3.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
          />
        </div>

        {error && (
          <p className="text-xs font-medium text-rose-600" role="alert">
            {error}
          </p>
        )}

        <div className="pt-2 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Vazgeç
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold cursor-pointer"
          >
            Projeyi Yayınla
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

/* ---------------- 3. AUTH / PROFILE MODAL ---------------- */

interface AuthModalProps {
  currentUser: DemoUser | null;
  supportRecords: SupportRecord[];
  onClose: () => void;
  onSignIn: (user: DemoUser) => void;
  onSignOut: () => void;
}

export function AuthModal({
  currentUser,
  supportRecords,
  onClose,
  onSignIn,
  onSignOut,
}: AuthModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  if (currentUser) {
    return (
      <ModalShell title="Hesabım" subtitle={currentUser.email} onClose={onClose}>
        <div className="space-y-5">
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="w-11 h-11 rounded-full bg-[#0F172A] text-white text-sm font-bold flex items-center justify-center shrink-0">
              {currentUser.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-base font-bold text-[#0F172A] truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#0F172A] mb-2.5">Son Destek Kayıtlarınız</h3>
            {supportRecords.length === 0 ? (
              <p className="text-xs text-slate-500 p-4 rounded-xl bg-slate-50 border border-slate-100">
                Henüz bir destek kaydınız bulunmuyor. Keşfet sayfasından dilediğiniz projeye katkıda bulunabilirsiniz.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden">
                {supportRecords.map((rec) => (
                  <div key={rec.id} className="flex items-center justify-between gap-3 px-4 py-3 bg-white">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] truncate">{rec.orgName}</p>
                      <p className="text-xs text-slate-500">
                        {rec.frequency} · {rec.date}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#059669] tabular-nums shrink-0">
                      {rec.amount.toLocaleString('tr-TR')} ₺
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onSignOut();
              onClose();
            }}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Çıkış Yap
          </button>
        </div>
      </ModalShell>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Lütfen ad soyad ve e-posta adresinizi girin.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    const initials = name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase();
    onSignIn({ name: name.trim(), email: email.trim(), initials });
    onClose();
  };

  return (
    <ModalShell
      title="Konu.net’e Giriş Yap"
      subtitle="Kaydettiğiniz projeleri ve destek geçmişinizi tek yerden yönetin"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="auth-name" className="block text-xs font-semibold text-slate-700 mb-1">
            Ad Soyad
          </label>
          <input
            id="auth-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Örn: Selim Arslan"
            className="w-full h-10 px-3.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
          />
        </div>
        <div>
          <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-700 mb-1">
            E-posta Adresi
          </label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="adiniz@ornek.com"
            className="w-full h-10 px-3.5 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
          />
        </div>

        {error && (
          <p className="text-xs font-medium text-rose-600" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full py-3 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold cursor-pointer"
        >
          Devam Et
        </button>

        <p className="text-[11px] text-center text-slate-500">
          Profil bilgileriniz yalnızca bu tarayıcıda saklanır.
        </p>
      </form>
    </ModalShell>
  );
}

/* ---------------- 4. INFO DRAWER / MODAL ---------------- */

const INFO_CONTENT: Record<InfoTopic, { title: string; subtitle: string; body: string[] }> = {
  hakkimizda: {
    title: 'Hakkımızda',
    subtitle: 'Konu.net — Fikirden Etkiye',
    body: [
      'Konu.net, Türkiye’de güvenilir sosyal etki projelerini, vakıfları ve dernekleri görünür kılmak ve destekçilerle doğrudan buluşturmak için tasarlanmış bağımsız bir keşif platformudur.',
      '“Bağımsız bir dünya mümkün” ilkesiyle hareket eder; herhangi bir komisyon almadan sivil toplumun şeffaflık ve etki odaklı çalışmalarını görünür kılarız.',
    ],
  },
  dogrulama: {
    title: 'Doğrulama Kriterleri',
    subtitle: 'Güvenilirlik nasıl denetlenir?',
    body: [
      'Konu.net üzerinde “Doğrulanmış” rozetine sahip her kuruluş belirli şeffaflık adımlarından geçer. Aşağıdaki üç temel ilke platformumuzun omurgasını oluşturur.',
    ],
  },
  kuruluslar: {
    title: 'Kuruluşlar İçin Konu.net',
    subtitle: 'Projenizi ücretsiz yayınlayın',
    body: [
      'Vakıflar, dernekler, kooperatifler ve bağımsız topluluk inisiyatifleri Konu.net’te ücretsiz profil oluşturarak hikayelerini, saha güncellemelerini ve ölçülebilir etki verilerini paylaşabilir.',
      'Destekçiler doğrudan resmi bağış sayfanıza yönlendirilebilir veya güvenli destek akışını kullanabilir. Platform komisyonu daima %0’dır.',
    ],
  },
  sss: {
    title: 'Sıkça Sorulan Sorular',
    subtitle: 'Merak edilenler',
    body: [
      'Konu.net komisyon alıyor mu? Hayır. Platformumuz üzerinden yapılan yönlendirmelerde ve listelemelerde %0 komisyon uygulanır.',
      'Hangi kuruluşlar listelenebilir? Eğitim, sağlık, çevre, spor, teknoloji, gençlik, hayvan hakları ve afet yardımı alanlarında aktif ve şeffaf çalışan tüm sivil toplum kuruluşları başvurabilir.',
      'Bu ekrandaki veriler gerçek mi? Bu arayüzde gösterilen rakamlar ve kuruluş örnekleri tanıtım amaçlı örnek verilerdir.',
    ],
  },
  gizlilik: {
    title: 'Gizlilik ve Veri Kullanımı',
    subtitle: 'Şeffaf veri ilkesi',
    body: [
      'Kaydettiğiniz projeler, eklediğiniz yeni girişimler ve demo destek kayıtları yalnızca kendi tarayıcınızın yerel belleğinde (localStorage) tutulur.',
      'Kişisel bilgileriniz üçüncü taraflarla paylaşılmaz ve reklam amacıyla kullanılmaz.',
    ],
  },
  iletisim: {
    title: 'İletişim',
    subtitle: 'Bize ulaşın',
    body: [
      'Kuruluş doğrulama başvuruları, iş birlikleri veya geri bildirimleriniz için bize merhaba@konu.net adresinden ulaşabilirsiniz.',
      'İstanbul merkezli ekibimiz tüm mesajları en geç 2 iş günü içinde yanıtlamaktadır.',
    ],
  },
};

export function InfoModal({
  topic,
  onClose,
  onOpenSubmitProject,
}: {
  topic: InfoTopic;
  onClose: () => void;
  onOpenSubmitProject: () => void;
}) {
  const content = INFO_CONTENT[topic];

  return (
    <ModalShell title={content.title} subtitle={content.subtitle} onClose={onClose}>
      <div className="space-y-4">
        {content.body.map((paragraph, i) => (
          <p key={i} className="text-sm text-slate-700 leading-relaxed">
            {paragraph}
          </p>
        ))}

        {topic === 'dogrulama' && (
          <div className="space-y-3 pt-2">
            {VERIFICATION_POINTS.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
              >
                <p className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#059669]" />
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        )}

        <div className="pt-3 flex items-center justify-end gap-2.5">
          {topic === 'kuruluslar' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSubmitProject();
              }}
              className="px-5 py-2.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold cursor-pointer"
            >
              Proje Ekle
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-slate-200 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
