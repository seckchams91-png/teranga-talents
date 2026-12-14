import React, { useState, useEffect } from 'react';
import { TalentCard } from '../features/talents/TalentCard';
import { TalentFilters, TalentFilterCriteria } from '../features/talents/TalentFilters';
import { Footer } from '../components/Footer';
import { INITIAL_TALENTS } from '../data/talents';
import { SPORTS_LIST } from '../data/sports';
import { initRevealObserver } from '../utils/helpers';
import {
  COLOR_PRIMARY,
  COLOR_DARK_1,
  COLOR_DARK_2,
  COLOR_ACCENT,
  COLOR_LIGHT,
  COLOR_WHITE,
  BORDER_SUBTLE,
} from '../utils/mediaGenerators';

const DEFAULT_FILTERS: TalentFilterCriteria = {
  search: '',
  ageGroup: '',
  region: '',
  poste: '',
  pied: '',
  niveau: '',
  statut: '',
  verified: false,
  withVideo: false,
};

const QUICK_FILTERS = [
  'Football',
  'Dakar',
  'U17',
  'Attaquants',
  'Profils vérifiés',
  'Avec vidéos',
];

const AGE_RANGES: Record<string, { min: number; max: number }> = {
  '13–15 ans': { min: 13, max: 15 },
  '16–17 ans': { min: 16, max: 17 },
  '18–20 ans': { min: 18, max: 20 },
  '21+': { min: 21, max: 99 },
};

export const TalentsPage: React.FC = () => {
  const [filters, setFilters] = useState<TalentFilterCriteria>(DEFAULT_FILTERS);
  const [activeTab, setActiveTab] = useState<string>('tous');
  const [sortOption, setSortOption] = useState<string>('pertinence');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [displayCount, setDisplayCount] = useState<number>(6);
  const [selectedSportIndex, setSelectedSportIndex] = useState<number>(0);

  useEffect(() => {
    return initRevealObserver();
  }, []);

  const activeFiltersCount =
    [
      filters.ageGroup,
      filters.region,
      filters.poste,
      filters.pied,
      filters.niveau,
      filters.statut,
    ].filter(Boolean).length +
    (filters.verified ? 1 : 0) +
    (filters.withVideo ? 1 : 0);

  // Filter talents
  let filteredTalents = INITIAL_TALENTS.filter((talent) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const combined =
        `${talent.prenom} ${talent.nom} ${talent.club} ${talent.ville} ${talent.poste}`.toLowerCase();
      if (!combined.includes(q)) return false;
    }

    if (filters.ageGroup) {
      const range = AGE_RANGES[filters.ageGroup];
      if (range && (talent.age < range.min || talent.age > range.max)) return false;
    }

    if (filters.region && talent.ville !== filters.region) return false;

    if (
      filters.poste &&
      talent.poste !== filters.poste &&
      !talent.postes_secondaires.includes(filters.poste)
    ) {
      return false;
    }

    if (filters.pied && talent.pied !== filters.pied) return false;

    if (filters.niveau && talent.division !== filters.niveau) return false;

    if (filters.statut && talent.statut !== filters.statut) return false;

    if (filters.verified && !talent.verified) return false;

    if (filters.withVideo && talent.videos.length === 0) return false;

    return true;
  });

  // Tab filtering
  if (activeTab === 'verifies') {
    filteredTalents = filteredTalents.filter((t) => t.verified);
  } else if (activeTab === 'a-decouvrir') {
    filteredTalents = filteredTalents.filter((t) => t.videos.length > 0);
  } else if (activeTab === 'nouveaux') {
    filteredTalents = [...filteredTalents].reverse();
  } else if (activeTab === 'tendances') {
    filteredTalents = [...filteredTalents].sort(
      (a, b) => (b.videos[0]?.vues ?? 0) - (a.videos[0]?.vues ?? 0)
    );
  }

  // Sorting
  if (sortOption === 'vues') {
    filteredTalents = [...filteredTalents].sort(
      (a, b) => (b.videos[0]?.vues ?? 0) - (a.videos[0]?.vues ?? 0)
    );
  } else if (sortOption === 'videos') {
    filteredTalents = [...filteredTalents].sort(
      (a, b) => b.videos.length - a.videos.length
    );
  } else if (sortOption === 'recents') {
    filteredTalents = [...filteredTalents].reverse();
  }

  const displayedTalents = filteredTalents.slice(0, displayCount);
  const hasMore = displayCount < filteredTalents.length;

  const handleQuickFilter = (tag: string) => {
    if (tag === 'Profils vérifiés') {
      setFilters({ ...filters, verified: !filters.verified });
    } else if (tag === 'Avec vidéos') {
      setFilters({ ...filters, withVideo: !filters.withVideo });
    } else if (tag === 'U17') {
      setFilters({ ...filters, ageGroup: '16–17 ans' });
    } else if (tag === 'Attaquants') {
      setFilters({ ...filters, poste: 'Avant-centre' });
    } else if (tag === 'Dakar') {
      setFilters({ ...filters, region: 'Dakar' });
    } else {
      setFilters({ ...filters, search: tag });
    }
  };

  return (
    <div className="min-h-screen" style={{ background: COLOR_PRIMARY }}>
      {/* Header search bar */}
      <div className="pt-24 pb-12 px-6" style={{ background: COLOR_DARK_1 }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-6 h-px" style={{ background: COLOR_ACCENT }} />
            <span
              className="text-[10px] font-semibold tracking-widest uppercase text-white/40"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Moteur de découverte
            </span>
          </div>

          <h1
            className="uppercase mb-8 text-white"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px,6vw,72px)',
              fontWeight: 800,
              lineHeight: 0.95,
            }}
          >
            <span className="text-white block">DÉCOUVRE</span>
            <span className="block" style={{ color: COLOR_WHITE }}>
              LES TALENTS.
            </span>
          </h1>

          <p
            className="text-white/45 text-sm leading-relaxed mb-8 max-w-lg"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
          >
            Explore les profils, regarde les performances et découvre la nouvelle génération du sport sénégalais.
          </p>

          <div
            className="flex gap-0 mb-5 max-w-2xl"
            style={{
              border: '1px solid rgba(255,255,255,0.15)',
              background: 'rgba(0,0,0,0.3)',
            }}
          >
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              placeholder="Rechercher un nom, une ville, un club, un poste…"
              className="flex-1 px-5 py-4 bg-transparent text-white text-sm outline-none placeholder-white/25"
              style={{ fontFamily: 'var(--font-body)' }}
            />
            <button
              type="button"
              className="px-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest cursor-pointer flex-shrink-0 transition-opacity hover:opacity-80"
              style={{
                background: COLOR_ACCENT,
                color: 'white',
                fontFamily: 'var(--font-body)',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <span className="hidden sm:inline">Rechercher</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {QUICK_FILTERS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleQuickFilter(tag)}
                className="text-[11px] px-3 py-1 cursor-pointer transition-all"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: `1px solid ${BORDER_SUBTLE}`,
                  color: 'rgba(255,255,255,0.45)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sports bar */}
      <div style={{ background: COLOR_DARK_2, borderBottom: `1px solid ${BORDER_SUBTLE}` }}>
        <div
          className="max-w-7xl mx-auto px-6 flex items-center gap-0 overflow-x-auto"
          style={{ scrollbarWidth: 'none' }}
        >
          {SPORTS_LIST.map((sport, idx) => (
            <button
              key={sport.label}
              type="button"
              onClick={() => setSelectedSportIndex(idx)}
              className="flex items-center gap-2 px-5 py-4 cursor-pointer transition-all flex-shrink-0 text-xs font-semibold uppercase tracking-widest"
              style={{
                fontFamily: 'var(--font-body)',
                color: selectedSportIndex === idx ? COLOR_WHITE : 'rgba(255,255,255,0.3)',
                borderBottom:
                  selectedSportIndex === idx
                    ? `2px solid ${COLOR_ACCENT}`
                    : '2px solid transparent',
              }}
            >
              <span>{sport.label}</span>
              {!sport.active && (
                <span
                  className="text-[8px] px-1.5 py-0.5 font-bold uppercase"
                  style={{
                    background: 'rgba(89,199,73,0.08)',
                    color: COLOR_WHITE,
                    letterSpacing: '0.04em',
                  }}
                >
                  Bientôt
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content area: Filters Sidebar + Talent Grid */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar desktop */}
          <aside className="hidden lg:block flex-shrink-0" style={{ width: 240 }}>
            <div className="sticky top-20">
              <div className="flex items-center justify-between mb-5">
                <span
                  className="text-xs font-bold uppercase tracking-widest text-white"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Filtres {activeFiltersCount > 0 && <span style={{ color: COLOR_WHITE }}>({activeFiltersCount})</span>}
                </span>
                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                    className="text-[10px] text-white/30 hover:text-white cursor-pointer uppercase tracking-widest transition-colors"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Réinitialiser
                  </button>
                )}
              </div>
              <TalentFilters filters={filters} setFilters={setFilters} />
            </div>
          </aside>

          {/* Main List */}
          <div className="flex-1 min-w-0">
            {/* Tabs & sort bar */}
            <div
              className="flex gap-0 mb-6 overflow-x-auto"
              style={{ scrollbarWidth: 'none', borderBottom: `1px solid ${BORDER_SUBTLE}` }}
            >
              {[
                { id: 'tous', label: 'Tous' },
                { id: 'a-decouvrir', label: 'À découvrir' },
                { id: 'tendances', label: 'Tendances' },
                { id: 'nouveaux', label: 'Nouveaux' },
                { id: 'verifies', label: 'Vérifiés' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setDisplayCount(6);
                  }}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all flex-shrink-0"
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: activeTab === tab.id ? COLOR_WHITE : 'rgba(255,255,255,0.3)',
                    borderBottom:
                      activeTab === tab.id
                        ? `2px solid ${COLOR_LIGHT}`
                        : '2px solid transparent',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Mobile filters button & count */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                className="lg:hidden flex items-center gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-widest cursor-pointer"
                style={{
                  border: `1px solid ${BORDER_SUBTLE}`,
                  background: 'rgba(255,255,255,0.05)',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                }}
              >
                <span>Filtres</span>
                {activeFiltersCount > 0 && (
                  <span
                    className="w-4 h-4 rounded-full flex items-center justify-center text-[10px]"
                    style={{ background: COLOR_ACCENT }}
                  >
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              <div
                className="text-xs text-white/40 font-medium"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {filteredTalents.length} profil{filteredTalents.length > 1 ? 's' : ''} trouvé{filteredTalents.length > 1 ? 's' : ''}
              </div>

              <div className="flex items-center gap-2">
                <span
                  className="text-xs text-white/30 hidden sm:inline"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Trier par :
                </span>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="px-3 py-1.5 text-xs text-white bg-transparent outline-none cursor-pointer"
                  style={{
                    border: `1px solid ${BORDER_SUBTLE}`,
                    background: COLOR_DARK_2,
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  <option value="pertinence">Pertinence</option>
                  <option value="vues">Plus vues</option>
                  <option value="videos">Nombre de vidéos</option>
                  <option value="recents">Plus récents</option>
                </select>
              </div>
            </div>

            {/* Mobile Filters Drawer */}
            {mobileFiltersOpen && (
              <div
                className="lg:hidden p-5 mb-6 rounded-sm"
                style={{
                  background: COLOR_DARK_2,
                  border: `1px solid ${BORDER_SUBTLE}`,
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-xs font-bold uppercase tracking-widest text-white"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Filtres avancés
                  </span>
                  {activeFiltersCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setFilters(DEFAULT_FILTERS)}
                      className="text-[10px] text-white/40 hover:text-white uppercase"
                    >
                      Réinitialiser
                    </button>
                  )}
                </div>
                <TalentFilters filters={filters} setFilters={setFilters} />
              </div>
            )}

            {/* Talent cards grid */}
            {displayedTalents.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {displayedTalents.map((talent) => (
                  <TalentCard key={talent.id} talent={talent} />
                ))}
              </div>
            ) : (
              <div
                className="py-20 text-center text-white/30 text-sm"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Aucun profil ne correspond à ces critères.
              </div>
            )}

            {/* Voir plus button */}
            {hasMore && (
              <div className="text-center mt-12">
                <button
                  type="button"
                  onClick={() => setDisplayCount((prev) => prev + 6)}
                  className="px-8 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90"
                  style={{
                    background: COLOR_ACCENT,
                    color: 'white',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  Voir plus de talents
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
