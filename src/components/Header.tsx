import { useState } from 'react';
import { Menu, Plus, Search, User, X } from 'lucide-react';
import type { DemoUser, InfoTopic } from '../types';
import { KonuLogo } from './BrandMark';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigateHome: () => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenInfo: (topic: InfoTopic) => void;
  onOpenAuth: () => void;
  onOpenSubmitProject: () => void;
  currentUser: DemoUser | null;
  savedCount: number;
  showSavedOnly: boolean;
  onToggleSavedOnly: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onNavigateHome,
  onScrollToSection,
  onOpenInfo,
  onOpenAuth,
  onOpenSubmitProject,
  currentUser,
  savedCount,
  showSavedOnly,
  onToggleSavedOnly,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-[68px]">
          {/* Left: Logo */}
          <button
            type="button"
            onClick={onNavigateHome}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-lg py-1 cursor-pointer"
            aria-label="Konu.net ana sayfaya dön"
          >
            <KonuLogo />
          </button>

          {/* Center: Pill-shaped Global Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-md lg:max-w-lg items-center">
            <div className="relative w-full">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={2}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  onNavigateHome();
                }}
                placeholder="Konu, dernek, vakıf veya etki alanı ara..."
                aria-label="Konu, dernek, vakıf veya etki alanı ara"
                className="w-full h-11 pl-11 pr-10 rounded-full bg-slate-50 border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#059669] focus:outline-none focus:ring-2 focus:ring-[#059669]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Aramayı temizle"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Nav Links & Actions */}
          <div className="hidden xl:flex items-center gap-6 shrink-0">
            <nav className="flex items-center gap-5 text-sm font-medium text-slate-600">
              <button
                type="button"
                onClick={() => onScrollToSection('kesfet')}
                className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Keşfet
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('nasil-calisir')}
                className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Nasıl Çalışır?
              </button>
              <button
                type="button"
                onClick={() => onOpenInfo('kuruluslar')}
                className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Kuruluşlar İçin
              </button>
            </nav>

            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              {currentUser ? (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-[#0F172A] text-white text-[11px] font-semibold flex items-center justify-center">
                    {currentUser.initials}
                  </span>
                  <span className="max-w-[96px] truncate">{currentUser.name.split(' ')[0]}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium text-slate-700 hover:text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Giriş Yap
                </button>
              )}

              <button
                type="button"
                onClick={onOpenSubmitProject}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
              >
                <Plus className="w-4 h-4" strokeWidth={2.5} />
                Proje Ekle
              </button>
            </div>
          </div>

          {/* Compact Desktop / Tablet Actions */}
          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSubmitProject}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              Proje Ekle
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Mobile Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4">
          {/* Mobile Search */}
          <div className="md:hidden relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                onNavigateHome();
              }}
              placeholder="Konu, dernek veya vakıf ara..."
              className="w-full h-11 pl-10 pr-9 rounded-full bg-slate-50 border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#059669] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Aramayı temizle"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <nav className="flex flex-col space-y-1 text-sm font-medium text-slate-700">
            <button
              type="button"
              onClick={() => handleLinkClick(() => onScrollToSection('kesfet'))}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50"
            >
              Keşfet
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onScrollToSection('nasil-calisir'))}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50"
            >
              Nasıl Çalışır?
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onOpenInfo('kuruluslar'))}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50"
            >
              Kuruluşlar İçin
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onToggleSavedOnly)}
              className="text-left px-3 py-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between"
            >
              <span>{showSavedOnly ? 'Tüm Projeleri Göster' : 'Kaydettiklerim'}</span>
              <span className="text-xs text-slate-500 tabular-nums">{savedCount}</span>
            </button>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenAuth)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 text-sm font-medium text-[#0F172A] hover:bg-slate-50"
            >
              <User className="w-4 h-4" />
              {currentUser ? currentUser.name : 'Giriş Yap'}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenSubmitProject)}
              className="sm:hidden inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#059669] text-white text-sm font-semibold hover:bg-[#047857]"
            >
              <Plus className="w-4 h-4" />
              Proje Ekle
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
