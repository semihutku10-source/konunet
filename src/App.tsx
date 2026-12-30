import { useEffect, useMemo, useState } from 'react';
import { Check, SearchX, SlidersHorizontal } from 'lucide-react';
import { INITIAL_ORGANIZATIONS } from './data/organizations';
import type { Category, DemoUser, InfoTopic, Organization, SupportRecord } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OrgCard } from './components/OrgCard';
import { OrgDetailView } from './components/OrgDetailView';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Footer } from './components/Footer';
import { AuthModal, InfoModal, SubmitProjectModal, SupportModal } from './components/Modals';

const STORAGE_KEYS = {
  orgs: 'konu_net_orgs_v1',
  saved: 'konu_net_saved_v1',
  supports: 'konu_net_supports_v1',
  user: 'konu_net_user_v1',
};

type SortMode = 'featured' | 'supporters' | 'newest';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [organizations, setOrganizations] = useState<Organization[]>(() => {
    const custom = loadFromStorage<Organization[]>(STORAGE_KEYS.orgs, []);
    const merged = [...custom, ...INITIAL_ORGANIZATIONS];
    const seen = new Set<string>();
    return merged.filter((o) => {
      if (seen.has(o.id)) return false;
      seen.add(o.id);
      return true;
    });
  });

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.saved, ['anadolu-egitim-koprusu'])
  );

  const [supportRecords, setSupportRecords] = useState<SupportRecord[]>(() =>
    loadFromStorage<SupportRecord[]>(STORAGE_KEYS.supports, [])
  );

  const [currentUser, setCurrentUser] = useState<DemoUser | null>(() =>
    loadFromStorage<DemoUser | null>(STORAGE_KEYS.user, null)
  );

  const [selectedCategory, setSelectedCategory] = useState<Category>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [activeOrgId, setActiveOrgId] = useState<string | null>(null);

  // Modal states
  const [supportModal, setSupportModal] = useState<{
    org: Organization;
    amount: number;
    frequency: 'Tek Seferlik' | 'Aylık Düzenli';
  } | null>(null);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<InfoTopic | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist user-added organizations & user preferences
  useEffect(() => {
    const userSubmitted = organizations.filter((o) => o.userSubmitted);
    localStorage.setItem(STORAGE_KEYS.orgs, JSON.stringify(userSubmitted));
  }, [organizations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.supports, JSON.stringify(supportRecords));
  }, [supportRecords]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.user);
    }
  }, [currentUser]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const activeOrg = useMemo(
    () => organizations.find((o) => o.id === activeOrgId) ?? null,
    [organizations, activeOrgId]
  );

  // Sync dynamic document title & OpenGraph/Twitter tags for sharing
  useEffect(() => {
    const defaultTitle = 'Konu.net — Fikirden Etkiye | Sosyal Etki Keşif Platformu';
    const defaultDesc =
      'Bağımsız bir dünya mümkün. Doğrulanmış vakıf, dernek ve topluluk projelerini Konu.net’te keşfedin, inceleyin ve %0 komisyonla destek olun.';
    const origin = window.location.origin;
    const isLocalPreview = origin.includes('localhost') || origin.includes('127.0.0.1');
    const canonicalOrigin = isLocalPreview ? 'https://www.konu.net' : origin;
    const defaultImage = `${canonicalOrigin}/og-image.jpg`;

    const title = activeOrg ? `${activeOrg.shortName} | Konu.net` : defaultTitle;
    const description = activeOrg
      ? `${activeOrg.tagline} ${activeOrg.city} · ${activeOrg.category} · %0 platform komisyonuyla destek olun.`
      : defaultDesc;
    const image = activeOrg?.coverImage
      ? `${canonicalOrigin}${activeOrg.coverImage}`
      : defaultImage;
    const pageUrl = activeOrg
      ? `${canonicalOrigin}${window.location.pathname}#${activeOrg.slug}`
      : `${canonicalOrigin}/`;

    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[property="og:image:secure_url"]', image);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', image);
    setMeta('meta[name="twitter:url"]', pageUrl);
    setMeta('meta[property="og:url"]', pageUrl);
  }, [activeOrg]);

  const totalSupporters = useMemo(
    () => organizations.reduce((sum, org) => sum + org.supportersCount, 0),
    [organizations]
  );

  const filteredOrganizations = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    const list = organizations.filter((org) => {
      if (showSavedOnly && !savedIds.includes(org.id)) return false;
      if (!showSavedOnly && selectedCategory !== 'Tümü' && org.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const searchable = [
        org.name,
        org.shortName,
        org.tagline,
        org.summary,
        org.category,
        org.city,
        ...org.secondaryTags,
      ]
        .join(' ')
        .toLocaleLowerCase('tr-TR');
      return searchable.includes(q);
    });

    if (sortMode === 'supporters') {
      return [...list].sort((a, b) => b.supportersCount - a.supportersCount);
    }
    if (sortMode === 'newest') {
      return [...list].sort((a, b) => b.foundedYear - a.foundedYear);
    }
    return list;
  }, [organizations, selectedCategory, searchQuery, sortMode, showSavedOnly, savedIds]);

  const handleToggleSave = (orgId: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(orgId);
      const next = exists ? prev.filter((id) => id !== orgId) : [...prev, orgId];
      showToast(exists ? 'Kaydedilenlerden çıkarıldı.' : 'Kaydedilenlere eklendi.');
      return next;
    });
  };

  const handleShare = (org: Organization) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#${org.slug}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    showToast(`${org.shortName} bağlantısı kopyalandı.`);
  };

  const handleNavigateHome = () => {
    setActiveOrgId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSection = (sectionId: string) => {
    if (activeOrgId) {
      setActiveOrgId(null);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCompleteSupport = (payload: {
    orgId: string;
    amount: number;
    frequency: 'Tek Seferlik' | 'Aylık Düzenli';
    method: 'card' | 'redirect';
    donorName: string;
    message: string;
  }) => {
    const targetOrg = organizations.find((o) => o.id === payload.orgId);
    if (!targetOrg) return;

    const initials = payload.donorName
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

    setOrganizations((prev) =>
      prev.map((org) => {
        if (org.id !== payload.orgId) return org;
        const newNote = payload.message
          ? [
              {
                id: `sn-${Date.now()}`,
                name: payload.donorName,
                initials: initials || 'KN',
                avatarBg: '#059669',
                amount: payload.amount,
                frequency: payload.frequency,
                message: payload.message,
                date: 'Az önce',
                likes: 0,
              },
              ...org.supporterNotes,
            ]
          : org.supporterNotes;

        return {
          ...org,
          supportersCount: org.supportersCount + 1,
          supporterNotes: newNote,
        };
      })
    );

    const record: SupportRecord = {
      id: `sup-${Date.now()}`,
      orgId: targetOrg.id,
      orgName: targetOrg.shortName,
      amount: payload.amount,
      frequency: payload.frequency,
      method: payload.method,
      date: 'Bugün',
      donorName: payload.donorName,
    };
    setSupportRecords((prev) => [record, ...prev]);
    showToast(`${targetOrg.shortName} için destek kaydınız oluşturuldu.`);
  };

  const handleAddProject = (newOrg: Organization) => {
    setOrganizations((prev) => [newOrg, ...prev]);
    setSelectedCategory('Tümü');
    setShowSavedOnly(false);
    setActiveOrgId(null);
    showToast(`${newOrg.name} keşif listesine eklendi.`);
    window.setTimeout(() => {
      document.getElementById('kesfet')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleLikeNote = (orgId: string, noteId: string) => {
    setOrganizations((prev) =>
      prev.map((org) => {
        if (org.id !== orgId) return org;
        return {
          ...org,
          supporterNotes: org.supporterNotes.map((n) =>
            n.id === noteId ? { ...n, likes: n.likes + 1 } : n
          ),
        };
      })
    );
  };

  const clearFilters = () => {
    setSelectedCategory('Tümü');
    setSearchQuery('');
    setShowSavedOnly(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigateHome={handleNavigateHome}
        onScrollToSection={handleScrollToSection}
        onOpenInfo={(topic) => setInfoTopic(topic)}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenSubmitProject={() => setSubmitModalOpen(true)}
        currentUser={currentUser}
        savedCount={savedIds.length}
        showSavedOnly={showSavedOnly}
        onToggleSavedOnly={() => {
          setActiveOrgId(null);
          setShowSavedOnly((v) => !v);
        }}
      />

      <main className="flex-1">
        {activeOrg ? (
          <OrgDetailView
            org={activeOrg}
            isSaved={savedIds.includes(activeOrg.id)}
            onToggleSave={handleToggleSave}
            onBack={handleNavigateHome}
            onStartSupport={(org, amount, frequency) =>
              setSupportModal({ org, amount, frequency })
            }
            onShare={handleShare}
            onLikeNote={handleLikeNote}
          />
        ) : (
          <>
            <HeroSection
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                document.getElementById('kesfet')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onExploreClick={() => handleScrollToSection('kesfet')}
              onOpenInfo={(topic) => setInfoTopic(topic)}
              totalOrgs={organizations.length}
              totalSupporters={totalSupporters}
              savedCount={savedIds.length}
              showSavedOnly={showSavedOnly}
              onToggleSavedOnly={() => setShowSavedOnly((v) => !v)}
            />

            {/* Main 3-Column Discovery Feed */}
            <section
              id="kesfet"
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 scroll-mt-[68px]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                    {showSavedOnly
                      ? 'Kaydettiğiniz Projeler'
                      : selectedCategory === 'Tümü'
                        ? 'Öne Çıkan Sosyal Etki Projeleri'
                        : `${selectedCategory} Projeleri`}
                  </h2>
                  <p className="text-sm text-slate-500 mt-0.5 tabular-nums">
                    {filteredOrganizations.length} kuruluş listeleniyor
                    {searchQuery.trim() ? ` · “${searchQuery.trim()}” araması` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 self-start sm:self-auto">
                  {(searchQuery || selectedCategory !== 'Tümü' || showSavedOnly) && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-xs font-semibold text-[#059669] hover:text-[#047857] px-2.5 py-1.5 cursor-pointer"
                    >
                      Filtreleri temizle
                    </button>
                  )}
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                    <span className="sr-only">Sıralama</span>
                    <select
                      value={sortMode}
                      onChange={(e) => setSortMode(e.target.value as SortMode)}
                      className="bg-transparent focus:outline-none font-semibold text-[#0F172A] cursor-pointer"
                    >
                      <option value="featured">Öne Çıkanlar</option>
                      <option value="supporters">En Çok Desteklenen</option>
                      <option value="newest">En Yeni Kuruluşlar</option>
                    </select>
                  </label>
                </div>
              </div>

              {filteredOrganizations.length === 0 ? (
                <div className="rounded-2xl bg-white border border-slate-200/90 py-16 px-6 text-center">
                  <span className="w-12 h-12 mx-auto rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
                    <SearchX className="w-6 h-6" />
                  </span>
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    Aramanızla eşleşen proje bulunamadı
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
                    Farklı bir anahtar kelime deneyebilir veya tüm etki alanlarını görüntülemek için filtreleri sıfırlayabilirsiniz.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 px-5 py-2.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold cursor-pointer"
                  >
                    Tüm Projeleri Göster
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredOrganizations.map((org) => (
                    <OrgCard
                      key={org.id}
                      org={org}
                      isSaved={savedIds.includes(org.id)}
                      onToggleSave={handleToggleSave}
                      onSelect={(selected) => {
                        setActiveOrgId(selected.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onQuickSupport={(selected) =>
                        setSupportModal({
                          org: selected,
                          amount: 250,
                          frequency: 'Tek Seferlik',
                        })
                      }
                      onShare={handleShare}
                    />
                  ))}
                </div>
              )}
            </section>

            <HowItWorksSection
              onOpenSubmitProject={() => setSubmitModalOpen(true)}
              onOpenInfo={(topic) => setInfoTopic(topic)}
            />
          </>
        )}
      </main>

      <Footer
        onOpenInfo={(topic) => setInfoTopic(topic)}
        onNavigateHome={handleNavigateHome}
      />

      {/* Interactive Modals */}
      {supportModal && (
        <SupportModal
          org={supportModal.org}
          initialAmount={supportModal.amount}
          initialFrequency={supportModal.frequency}
          currentUser={currentUser}
          onClose={() => setSupportModal(null)}
          onComplete={handleCompleteSupport}
        />
      )}

      {submitModalOpen && (
        <SubmitProjectModal
          onClose={() => setSubmitModalOpen(false)}
          onAddProject={handleAddProject}
        />
      )}

      {authModalOpen && (
        <AuthModal
          currentUser={currentUser}
          supportRecords={supportRecords}
          onClose={() => setAuthModalOpen(false)}
          onSignIn={(user) => {
            setCurrentUser(user);
            showToast(`Hoş geldiniz, ${user.name.split(' ')[0]}.`);
          }}
          onSignOut={() => {
            setCurrentUser(null);
            showToast('Çıkış yapıldı.');
          }}
        />
      )}

      {infoTopic && (
        <InfoModal
          topic={infoTopic}
          onClose={() => setInfoTopic(null)}
          onOpenSubmitProject={() => setSubmitModalOpen(true)}
        />
      )}

      {/* Subtle Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0F172A] text-white text-sm font-medium shadow-lg ${
            activeOrg ? 'bottom-20 lg:bottom-5' : 'bottom-5'
          }`}
        >
          <Check className="w-4 h-4 text-[#10B981]" strokeWidth={2.5} />
          <span className="whitespace-nowrap">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
