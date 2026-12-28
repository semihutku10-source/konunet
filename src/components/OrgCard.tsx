import { BadgeCheck, Heart, Share2 } from 'lucide-react';
import type { Organization } from '../types';
import { EditorialCover, OrgAvatar } from './BrandMark';

interface OrgCardProps {
  org: Organization;
  isSaved: boolean;
  onToggleSave: (orgId: string) => void;
  onSelect: (org: Organization) => void;
  onQuickSupport: (org: Organization) => void;
  onShare: (org: Organization) => void;
}

export function OrgCard({
  org,
  isSaved,
  onToggleSave,
  onSelect,
  onQuickSupport,
  onShare,
}: OrgCardProps) {
  return (
    <article
      className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300"
    >
      {/* 16:9 Cover Image Area */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(org)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(org);
          }
        }}
        className="relative aspect-video w-full overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
      >
        <EditorialCover org={org} />

        {/* Subtle gradient scrim for top control legibility */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-950/55 via-slate-950/20 to-transparent pointer-events-none" />

        {/* Top-left subtle category pill */}
        <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-sm text-white text-[11px] font-medium tracking-wide">
          {org.category}
        </span>

        {/* Top-right bookmark / heart toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(org.id);
          }}
          aria-label={isSaved ? `${org.name} kaydını kaldır` : `${org.name} kaydet`}
          aria-pressed={isSaved}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer ${
            isSaved
              ? 'bg-white text-[#E11D48] shadow-sm'
              : 'bg-slate-950/45 text-white hover:bg-white hover:text-[#0F172A]'
          }`}
        >
          <Heart className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} strokeWidth={2} />
        </button>
      </div>

      {/* Overlapping Circular Logo + Every.org-inspired Tonal Content Band */}
      <div
        className="relative px-5 pt-9 pb-4 flex-1 flex flex-col cursor-pointer"
        style={{ backgroundColor: org.cardTint }}
        onClick={() => onSelect(org)}
      >
        <div className="absolute -top-7 left-5">
          <OrgAvatar org={org} size="md" />
        </div>

        <div className="flex items-center gap-1.5 min-w-0">
          <h3 className="text-[17px] font-bold text-[#0F172A] leading-snug truncate group-hover:text-[#059669] transition-colors">
            {org.shortName}
          </h3>
          {org.verified && (
            <span title="Doğrulanmış Kuruluş" className="shrink-0">
              <BadgeCheck className="w-[18px] h-[18px] text-[#059669]" strokeWidth={2.2} />
            </span>
          )}
        </div>

        <p className="text-xs text-slate-500 mt-0.5">
          {org.city}
          <span className="mx-1.5" aria-hidden="true">·</span>
          <span>Kuruluş {org.foundedYear}</span>
        </p>

        <p className="mt-2.5 text-sm text-slate-700 leading-relaxed line-clamp-2">
          {org.tagline}
        </p>
      </div>

      {/* Clean White Card Footer (Every.org action bar pattern) */}
      <div className="px-5 py-3.5 bg-white border-t border-slate-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onShare(org);
            }}
            aria-label={`${org.name} paylaş`}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-[#059669] hover:bg-emerald-50 transition-colors shrink-0 cursor-pointer"
          >
            <Share2 className="w-4 h-4" strokeWidth={1.9} />
          </button>
          <span className="text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
            {org.supportersCount.toLocaleString('tr-TR')} destekçi
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelect(org)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            İncele
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickSupport(org);
            }}
            className="px-4 py-1.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Destek Ol
          </button>
        </div>
      </div>
    </article>
  );
}
