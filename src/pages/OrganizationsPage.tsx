import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ORGANIZATIONS, ECOSYSTEM_ACTORS } from '../data/organizations';
import { OPPORTUNITIES } from '../data/opportunities';
import { TALENTS } from '../data/talents';
import { OrganizationFiltersState, OrganizationSort } from '../types/organization';
import { OrganizationCard } from '../features/organizations/OrganizationCard';
import { OrganizationFilters, SENEGAL_REGIONS, SPORT_OPTIONS } from '../features/organizations/OrganizationFilters';
import {
  matchesFilters,
  sortOrganizations,
  getOrganizationActiveOpportunities,
  getOrganizationAssociatedTalents,
} from '../utils/organizationHelpers';
import { Footer } from '../components/Footer';

const CATEGORY_TABS = [
  { id: 'all', label: 'TOUTES' },
  { id: 'Académie', label: 'ACADÉMIES' },
  { id: 'Club', label: 'CLUBS' },
  { id: 'Centre de formation', label: 'CENTRES DE FORMATION' },
  { id: 'Coach / Préparateur', label: 'COACHS' },
  { id: 'Agent / Recruteur', label: 'AGENTS & RECRUTEURS' },
  { id: 'Complexe sportif', label: 'COMPLEXES SPORTIFS' },
  { id: 'Organisateur d’événements', label: 'ORGANISATEURS' },
];

const INITIAL_FILTERS: OrganizationFiltersState = {
  category: 'all',
  sport: 'all',
  region: 'all',
  ville: '',
  categorieAge: 'all',
  verifiedOnly: false,
  withOpportunitiesOnly: false,
  withTalentsOnly: false,
  search: '',
  sortBy: 'pertinence',
};

export const OrganizationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { loggedIn, role } = useAuth();

  const [filters, setFilters] = useState<OrganizationFiltersState>(INITIAL_FILTERS);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Update a subset of filters
  const handleFilterChange = (updated: Partial<OrganizationFiltersState>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  // Reset all filters
  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  // Filtered and sorted ecosystem actors
  const filteredOrganizations = useMemo(() => {
    const matched = ECOSYSTEM_ACTORS.filter((actor) =>
      matchesFilters(actor, filters, OPPORTUNITIES, TALENTS)
    );
    return sortOrganizations(matched, filters.sortBy, OPPORTUNITIES, TALENTS);
  }, [filters]);

  // Structures à la une (Max 3)
  const spotlightStructures = useMemo(() => {
    return ORGANIZATIONS.filter((org) => {
      const activeOpps = getOrganizationActiveOpportunities(org, OPPORTUNITIES).length;
      return org.verified || activeOpps > 0;
    }).slice(0, 3);
  }, []);

  // Structures qui recrutent actuellement (having real active opps)
  const recruitingStructures = useMemo(() => {
    return ORGANIZATIONS.filter((org) => {
      const activeOpps = getOrganizationActiveOpportunities(org, OPPORTUNITIES);
      return activeOpps.length > 0;
    });
  }, []);

  // Compute count of structures per region
  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const r of SENEGAL_REGIONS) {
      counts[r] = ECOSYSTEM_ACTORS.filter(
        (o) => o.region.toLowerCase() === r.toLowerCase()
      ).length;
    }
    return counts;
  }, []);

  // Compute count of structures per sport
  const sportCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of SPORT_OPTIONS) {
      counts[s] = ECOSYSTEM_ACTORS.filter(
        (o) =>
          o.sport.toLowerCase() === s.toLowerCase() ||
          o.disciplines.some((d) => d.toLowerCase() === s.toLowerCase())
      ).length;
    }
    return counts;
  }, []);

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#002D1B] text-white flex flex-col pt-16">
      {/* 1. HERO COMPACT */}
      <section className="relative py-12 lg:py-16 px-6 bg-gradient-to-b from-[#002012] to-[#002D1B] border-b border-[#004020]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-[#59C749]" />
            <span
              className="text-[10px] font-bold uppercase tracking-widest text-[#59C749]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Annuaire officiel des structures
            </span>
          </div>

          <h1
            className="text-white text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            DÉCOUVRE <br />
            <span className="text-[#59C749]">L’ÉCOSYSTÈME SPORTIF.</span>
          </h1>

          <p
            className="text-white/60 text-sm sm:text-base max-w-2xl leading-relaxed"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Académies, clubs, centres de formation et acteurs du sport sénégalais réunis au même endroit.
          </p>

          {/* Search bar */}
          <div className="max-w-2xl relative">
            <div className="flex items-center bg-[#071A11] border border-[#004020] focus-within:border-[#59C749] transition-colors">
              <span className="pl-4 text-white/30 text-sm">🔍</span>
              <input
                type="text"
                value={filters.search}
                onChange={(e) => handleFilterChange({ search: e.target.value })}
                placeholder="Rechercher une académie, un club, une ville, un sport…"
                className="w-full py-3.5 px-3 bg-transparent text-white text-xs sm:text-sm outline-none placeholder-white/25"
                style={{ fontFamily: 'var(--font-body)' }}
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => handleFilterChange({ search: '' })}
                  className="px-3 text-white/40 hover:text-white text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY TABS */}
      <section className="sticky top-14 z-30 bg-[#002517]/95 backdrop-blur-md border-b border-[#004020]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            {CATEGORY_TABS.map((tab) => {
              const active = filters.category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    handleFilterChange({ category: tab.id });
                    scrollToCatalog();
                  }}
                  className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#59C749] text-white'
                      : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                  }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. STRUCTURES À DÉCOUVRIR (SPOTLIGHT) */}
      {filters.category === 'all' && !filters.search && filters.sport === 'all' && filters.region === 'all' && (
        <section className="py-10 px-6 border-b border-[#004020] bg-[#071A11]/60">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#59C749]" />
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest text-[#59C749]"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Mise en lumière
                  </span>
                </div>
                <h2
                  className="text-white text-xl sm:text-2xl font-black uppercase tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  STRUCTURES À DÉCOUVRIR
                </h2>
              </div>
              <span className="text-[10px] text-white/35" style={{ fontFamily: 'var(--font-body)' }}>
                Sélection indicative · Découverte selon l'actualité des détections
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {spotlightStructures.map((org) => {
                const activeOpps = getOrganizationActiveOpportunities(org, OPPORTUNITIES).length;
                const associatedTalents = getOrganizationAssociatedTalents(org, TALENTS).length;
                return (
                  <OrganizationCard
                    key={org.id}
                    organization={org}
                    activeOpportunitiesCount={activeOpps}
                    associatedTalentsCount={associatedTalents}
                  />
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. STRUCTURES QUI RECRUTENT ACTUELLEMENT */}
      {recruitingStructures.length > 0 && filters.category === 'all' && !filters.search && (
        <section className="py-10 px-6 border-b border-[#004020] bg-[#002213]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">⚡</span>
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest text-[#59C749]"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Opportunités en cours
                  </span>
                </div>
                <h2
                  className="text-white text-xl sm:text-2xl font-black uppercase tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  STRUCTURES AVEC DES OPPORTUNITÉS ACTIVES
                </h2>
              </div>
              <span
                className="text-[9px] px-2 py-0.5 bg-yellow-500/10 text-yellow-400/90 border border-yellow-500/20 uppercase font-semibold tracking-wider"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Données de démonstration
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {recruitingStructures.map((org) => {
                const activeOpps = getOrganizationActiveOpportunities(org, OPPORTUNITIES).length;
                const associatedTalents = getOrganizationAssociatedTalents(org, TALENTS).length;
                return (
                  <OrganizationCard
                    key={org.id}
                    organization={org}
                    activeOpportunitiesCount={activeOpps}
                    associatedTalentsCount={associatedTalents}
                  />
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 5. MAIN CATALOG WITH SIDEBAR FILTERS */}
      <section id="catalog" className="py-10 px-6 flex-1">
        <div className="max-w-7xl mx-auto">
          {/* Header controls bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#004020]">
            <div>
              <span
                className="text-xs text-white/50"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Affichage de <strong className="text-white font-bold">{filteredOrganizations.length}</strong> structure{filteredOrganizations.length > 1 ? 's' : ''}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Mobile Filter Button */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden px-3 py-2 bg-[#071A11] border border-[#004020] hover:border-[#59C749] text-xs font-semibold text-white flex items-center gap-2 cursor-pointer"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <span>⚙ Filtres</span>
                {[
                  filters.sport !== 'all',
                  filters.region !== 'all',
                  filters.ville.trim() !== '',
                  filters.categorieAge !== 'all',
                  filters.verifiedOnly,
                  filters.withOpportunitiesOnly,
                  filters.withTalentsOnly,
                ].filter(Boolean).length > 0 && (
                  <span className="w-4 h-4 rounded-full bg-[#59C749] text-white text-[9px] font-bold flex items-center justify-center">
                    {[
                      filters.sport !== 'all',
                      filters.region !== 'all',
                      filters.ville.trim() !== '',
                      filters.categorieAge !== 'all',
                      filters.verifiedOnly,
                      filters.withOpportunitiesOnly,
                      filters.withTalentsOnly,
                    ].filter(Boolean).length}
                  </span>
                )}
              </button>

              {/* Sort Selector */}
              <div className="flex items-center gap-2">
                <span
                  className="text-xs text-white/40 hidden sm:inline"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Trier par :
                </span>
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange({ sortBy: e.target.value as OrganizationSort })}
                  className="p-2 bg-[#071A11] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749] transition-colors cursor-pointer"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  <option value="pertinence">Pertinence</option>
                  <option value="recent">Plus récentes</option>
                  <option value="actif">Plus actives</option>
                  <option value="verifie">Vérifiées</option>
                </select>
              </div>
            </div>
          </div>

          {/* Catalog layout: Sidebar + Grid */}
          <div className="flex gap-8">
            <OrganizationFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleResetFilters}
              totalResults={filteredOrganizations.length}
              isOpenMobile={mobileFiltersOpen}
              onCloseMobile={() => setMobileFiltersOpen(false)}
            />

            <div className="flex-1 min-w-0">
              {filteredOrganizations.length > 0 ? (
                <div className="grid sm:grid-cols-2 xl:grid-cols-2 gap-5">
                  {filteredOrganizations.map((org) => {
                    const activeOpps = getOrganizationActiveOpportunities(org, OPPORTUNITIES).length;
                    const associatedTalents = getOrganizationAssociatedTalents(org, TALENTS).length;
                    return (
                      <OrganizationCard
                        key={org.id}
                        organization={org}
                        activeOpportunitiesCount={activeOpps}
                        associatedTalentsCount={associatedTalents}
                      />
                    );
                  })}
                </div>
              ) : (
                /* 13. ÉTAT VIDE */
                <div className="p-12 text-center bg-[#071A11] border border-[#004020] space-y-4 my-6">
                  <div className="text-3xl">🏟</div>
                  <h3
                    className="text-white font-bold text-lg uppercase tracking-wider"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    AUCUNE STRUCTURE NE CORRESPOND À CES CRITÈRES.
                  </h3>
                  <p
                    className="text-white/50 text-xs max-w-md mx-auto leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Essayez d’élargir votre recherche en modifiant vos critères ou découvrez toutes les structures disponibles.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="px-4 py-2 bg-[#59C749] hover:bg-[#4eb53f] text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      Réinitialiser les filtres
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleResetFilters();
                        handleFilterChange({ category: 'all' });
                      }}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-wider cursor-pointer border border-white/10 transition-colors"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      Voir toutes les structures
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 9. EXPLORER PAR RÉGION */}
      <section className="py-12 px-6 bg-[#071A11] border-t border-[#004020]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#59C749]" />
                <span
                  className="text-[10px] font-bold uppercase tracking-widest text-white/40"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Maillage territorial
                </span>
              </div>
              <h2
                className="text-white text-xl sm:text-2xl font-black uppercase tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                EXPLORER PAR RÉGION
              </h2>
            </div>
            <span className="text-white/40 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
              14 régions du Sénégal
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {SENEGAL_REGIONS.map((region) => {
              const count = regionCounts[region] || 0;
              const isSelected = filters.region.toLowerCase() === region.toLowerCase();
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => {
                    handleFilterChange({ region: isSelected ? 'all' : region });
                    scrollToCatalog();
                  }}
                  className={`p-3 text-left border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#59C749] border-[#59C749] text-white'
                      : 'bg-[#002D1B] border-[#004020] hover:border-white/20 text-white/80 hover:text-white'
                  }`}
                >
                  <div
                    className="font-bold text-xs uppercase truncate"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {region}
                  </div>
                  <div
                    className={`text-[10px] mt-1 ${
                      isSelected ? 'text-white/80' : 'text-white/40'
                    }`}
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {count} structure{count > 1 ? 's' : ''}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. PAR SPORT */}
      <section className="py-12 px-6 border-t border-[#004020] bg-[#002416]">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#59C749]" />
                <span
                  className="text-[10px] font-bold uppercase tracking-widest text-white/40"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Disciplines sportives
                </span>
              </div>
              <h2
                className="text-white text-xl sm:text-2xl font-black uppercase tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                PAR SPORT
              </h2>
            </div>
            <span className="text-white/40 text-xs" style={{ fontFamily: 'var(--font-body)' }}>
              Filières de détection et formation
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SPORT_OPTIONS.map((sport) => {
              const count = sportCounts[sport] || 0;
              const isSelected = filters.sport.toLowerCase() === sport.toLowerCase();
              return (
                <div
                  key={sport}
                  onClick={() => {
                    if (count > 0) {
                      handleFilterChange({ sport: isSelected ? 'all' : sport });
                      scrollToCatalog();
                    }
                  }}
                  className={`p-5 border transition-all ${
                    count > 0
                      ? 'cursor-pointer bg-[#071A11] border-[#004020] hover:border-[#59C749]'
                      : 'bg-[#071A11]/40 border-white/5 opacity-70 cursor-not-allowed'
                  } ${isSelected ? 'ring-1 ring-[#59C749]' : ''}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3
                      className="text-white font-bold text-base uppercase"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {sport}
                    </h3>
                    {count > 0 ? (
                      <span className="text-[10px] px-2 py-0.5 bg-[#59C749]/20 text-[#59C749] font-semibold">
                        {count} active{count > 1 ? 's' : ''}
                      </span>
                    ) : (
                      <span className="text-[9px] px-2 py-0.5 bg-white/5 text-white/40 uppercase">
                        Bientôt disponible
                      </span>
                    )}
                  </div>
                  <p
                    className="text-white/40 text-xs leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {count > 0
                      ? `Consulter les structures proposant des formations et détections en ${sport}.`
                      : `Les structures partenaires en ${sport} seront bientôt répertoriées.`}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. CTA POUR STRUCTURES */}
      <section className="py-14 px-6 bg-gradient-to-r from-[#003318] via-[#004020] to-[#002D1B] border-t border-[#59C749]/40 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <span
            className="text-[10px] font-bold uppercase tracking-widest text-[#59C749]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Rejoindre le réseau TERANGA TALENTS
          </span>

          <h2
            className="text-white text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            VOUS REPRÉSENTEZ <br />
            <span className="text-[#59C749]">UNE STRUCTURE SPORTIVE ?</span>
          </h2>

          <p
            className="text-white/70 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Créez votre vitrine, publiez vos opportunités et découvrez des talents.
          </p>

          <div className="pt-3">
            {loggedIn && role === 'organization' ? (
              <button
                type="button"
                onClick={() => navigate('/dashboard/structure')}
                className="px-6 py-3 bg-[#59C749] hover:bg-[#4eb53f] text-white font-bold text-xs uppercase tracking-widest cursor-pointer transition-colors shadow-lg"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Gérer ma structure →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/inscription?type=club')}
                className="px-6 py-3 bg-[#59C749] hover:bg-[#4eb53f] text-white font-bold text-xs uppercase tracking-widest cursor-pointer transition-colors shadow-lg"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Créer un compte professionnel →
              </button>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
