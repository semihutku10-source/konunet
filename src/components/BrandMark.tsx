import { useState } from 'react';
import { Award, Compass, Users } from 'lucide-react';
import type { Organization } from '../types';

export function KonuLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-[21px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 36 36"
        className={iconSize}
        fill="none"
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="16" stroke="#059669" strokeWidth="3.2" />
        <path
          d="M11.5 18C11.5 14.4101 14.4101 11.5 18 11.5C21.5899 11.5 24.5 14.4101 24.5 18C24.5 21.5899 21.5899 24.5 18 24.5"
          stroke="#06B6D4"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="3.4" fill="#0F172A" />
      </svg>
      <span
        className={`font-bold tracking-tight text-[#0F172A] ${textSize}`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Konu<span className="text-[#059669]">.net</span>
      </span>
    </span>
  );
}

export function OrgAvatar({
  org,
  size = 'md',
  className = '',
}: {
  org: Pick<Organization, 'logoMonogram' | 'logoBg' | 'logoText' | 'name'>;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClass =
    size === 'sm'
      ? 'w-10 h-10 text-xs'
      : size === 'lg'
        ? 'w-20 h-20 text-2xl'
        : 'w-14 h-14 text-sm';

  return (
    <div
      className={`rounded-full flex items-center justify-center font-bold tracking-tight ring-4 ring-white shadow-sm shrink-0 select-none ${sizeClass} ${className}`}
      style={{
        backgroundColor: org.logoBg,
        color: org.logoText,
        fontFamily: 'var(--font-display)',
      }}
      aria-label={`${org.name} logosu`}
    >
      {org.logoMonogram}
    </div>
  );
}

export function EditorialCover({
  org,
  className = '',
}: {
  org: Organization;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (org.coverImage && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={org.coverImage}
          alt={`${org.name} saha çalışması`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${org.coverCropClass ?? 'object-center'}`}
        />
      </div>
    );
  }

  if (org.coverArtVariant === 'spor') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#134E4A] to-[#059669] flex items-center justify-center ${className}`}
      >
        <svg
          viewBox="0 0 640 360"
          className="absolute inset-0 w-full h-full opacity-30"
          fill="none"
          aria-hidden="true"
        >
          <path d="M-40 280 C 120 190, 260 320, 440 160 C 520 90, 610 110, 680 70" stroke="#2DD4BF" strokeWidth="3" />
          <path d="M-40 310 C 120 220, 260 350, 440 190 C 520 120, 610 140, 680 100" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M-40 340 C 120 250, 260 380, 440 220 C 520 150, 610 170, 680 130" stroke="#10B981" strokeWidth="2" />
          <circle cx="490" cy="115" r="56" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="155" cy="135" r="95" stroke="#5EEAD4" strokeWidth="1.5" />
        </svg>
        <div className="relative z-10 flex flex-col items-center text-white text-center px-6">
          <Award className="w-10 h-10 mb-2.5 text-[#5EEAD4]" strokeWidth={1.75} />
          <p className="text-lg font-semibold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Mahallede Eşit Spor
          </p>
          <p className="text-xs text-white/75 mt-1">Atletizm · Basketbol · Yüzme</p>
        </div>
      </div>
    );
  }

  if (org.coverArtVariant === 'genclik') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0C4A6E] to-[#0891B2] flex items-center justify-center ${className}`}
      >
        <svg
          viewBox="0 0 640 360"
          className="absolute inset-0 w-full h-full opacity-25"
          fill="none"
          aria-hidden="true"
        >
          <rect x="60" y="54" width="170" height="170" rx="28" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="235" y="130" width="170" height="170" rx="85" stroke="#22D3EE" strokeWidth="2.5" />
          <rect x="420" y="64" width="160" height="220" rx="24" stroke="#67E8F9" strokeWidth="1.75" />
          <line x1="0" y1="290" x2="640" y2="290" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
        <div className="relative z-10 flex flex-col items-center text-white text-center px-6">
          <Users className="w-10 h-10 mb-2.5 text-[#67E8F9]" strokeWidth={1.75} />
          <p className="text-lg font-semibold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Açık Kültür ve Çalışma Alanı
          </p>
          <p className="text-xs text-white/75 mt-1">Kitaplık · Sanat · Mentorluk</p>
        </div>
      </div>
    );
  }

  // Fallback for user-submitted or broken images
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#059669] flex items-center justify-center ${className}`}
    >
      <div className="relative z-10 flex flex-col items-center text-white text-center px-6">
        <Compass className="w-9 h-9 mb-2 text-[#6EE7B7]" strokeWidth={1.75} />
        <p className="text-base font-semibold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
          {org.shortName}
        </p>
        <p className="text-xs text-white/75 mt-1">{org.category} · {org.city}</p>
      </div>
    </div>
  );
}
