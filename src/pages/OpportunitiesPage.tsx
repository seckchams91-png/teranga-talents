import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSaved } from '../context/SavedContext';
import { OPPORTUNITIES, OPPORTUNITY_TYPES } from '../data/opportunities';
import { REGIONS_LIST } from '../data/regions';
import { OpportunityCard } from '../features/opportunities/OpportunityCard';
import { OpportunityFilters } from '../features/opportunities/OpportunityFilters';
import { Footer } from '../components/Footer';
import { generateSlug } from '../utils/helpers';
import { Opportunity } from '../types/opportunity';

export const OpportunitiesPage: React.FC = () => {
  const navigate = useNavigate();
  const { isOpportunitySaved, toggleSaveOpportunity } = useSaved();

  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState('Toutes');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedSport, setSelectedSport] = useState('');
  const [selectedStatut, setSelectedStatut] = useState('');
  const [sortBy, setSortBy] = useState('pertinence');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeFiltersCount = [selectedRegion, selectedSport, selectedStatut].filter(Boolean).length;

  const filteredOpportunities = useMemo(() => {
    return OPPORTUNITIES.filter((opp: Opportunity) => {
      if (
        query &&
        !`${opp.titre} ${opp.structure} ${opp.ville} ${opp.sport}`
          .toLowerCase()
          .includes(query.toLowerCase())
      ) {
        return false;
      }
      if (selectedType !== 'Toutes' && opp.type !== selectedType) {
        return false;
      }
      if (selectedRegion && opp.region !== selectedRegion) {
        return false;
      }
      if (selectedSport && opp.sport !== selectedSport) {
        return false;
      }
      if (selectedStatut && opp.statut !== selectedStatut) {
        return false;
      }
      return true;
    }).sort((a: Opportunity, b: Opportunity) => {
      if (sortBy === 'date-proche') return a.date.localeCompare(b.date);
      if (sortBy === 'limite') return (a.dateLimite || '').localeCompare(b.dateLimite || '');
      if (sortBy === 'recentes') return b.id - a.id;
      return 0;
    });
  }, [query, selectedType, selectedRegion, selectedSport, selectedStatut, sortBy]);

  const resetAllFilters = () => {
    setQuery('');
    setSelectedType('Toutes');
    setSelectedRegion('');
    setSelectedSport('');
    setSelectedStatut('');
  };

  const handleCardClick = (opp: Opportunity) => {
    navigate(`/opportunites/${generateSlug(opp.id, opp.titre)}`);
  };

  const featuredOpps = useMemo(() => {
    return OPPORTUNITIES.filter((o: Opportunity) => o.statut === 'Ouverte').slice(0, 3);
  }, []);

  return (
    <div className="min-h-screen" style={{ background: '#002D1B' }}>
      {/* Header */}
      <div className="pt-24 pb-12 px-6" style={{ background: '#004020' }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-5 h-px" style={{ background: '#59C749' }} />
            <span
              className="text-[10px] font-semibold tracking-widest uppercase text-white/35"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Moteur d'opportunités
            </span>
          </div>

          <h1
            className="text-white uppercase mb-3"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 5vw, 64px)',
              fontWeight: 800,
              lineHeight: 0.95,
            }}
          >
            TROUVE
            <br />
            TA PROCHAINE
            <br />
            OPPORTUNITÉ.
          </h1>

          <p
            className="text-white/40 text-sm leading-relaxed mb-8 max-w-lg"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 300 }}
          >
            Détections, essais, tournois, stages et recrutements sportifs au Sénégal et ailleurs.
          </p>

          <div
            className="flex max-w-2xl"
            style={{
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(0,0,0,0.25)',
            }}
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une détection, un club, une ville…"
              className="flex-1 px-5 py-4 bg-transparent text-white text-sm outline-none placeholder-white/25"
              style={{ fontFamily: 'var(--font-body)' }}
            />
            <div
              className="px-5 flex items-center"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Type horizontal tabs bar */}
      <div
        style={{
          background: '#071A11',
          borderBottom: '1px solid #004020',
        }}
      >
        <div
          className="max-w-7xl mx-auto px-5 flex overflow-x-auto"
          style={{ scrollbarWidth: 'none' }}
        >
          {['Toutes', ...OPPORTUNITY_TYPES].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className="flex-shrink-0 px-4 py-4 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all whitespace-nowrap"
              style={{
                fontFamily: 'var(--font-body)',
                color: selectedType === type ? '#59C749' : 'rgba(255,255,255,0.3)',
                borderBottom:
                  selectedType === type ? '2px solid #59C749' : '2px solid transparent',
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Content area */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
        <div className="flex gap-8">
          {/* Aside Desktop Filters */}
          <aside className="hidden lg:block flex-shrink-0" style={{ width: 220 }}>
            <div className="sticky top-20">
              <div
                className="text-xs font-bold uppercase tracking-widest text-white mb-5"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Filtres{' '}
                {activeFiltersCount > 0 && (
                  <span style={{ color: '#59C749' }}>({activeFiltersCount})</span>
                )}
              </div>
              <OpportunityFilters
                selectedSport={selectedSport}
                selectedRegion={selectedRegion}
                selectedStatut={selectedStatut}
                onSelectSport={setSelectedSport}
                onSelectRegion={setSelectedRegion}
                onSelectStatut={setSelectedStatut}
                onReset={() => {
                  setSelectedRegion('');
                  setSelectedSport('');
                  setSelectedStatut('');
                }}
              />
            </div>
          </aside>

          {/* Main list */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <span className="text-sm" style={{ fontFamily: 'var(--font-body)' }}>
                <span className="font-bold text-white">
                  {filteredOpportunities.length}
                </span>{' '}
                <span className="text-white/35">
                  opportunité{filteredOpportunities.length > 1 ? 's' : ''} trouvée
                  {filteredOpportunities.length > 1 ? 's' : ''}
                </span>
              </span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest cursor-pointer"
                  style={{
                    border: `1px solid ${activeFiltersCount > 0 ? '#59C74980' : '#004020'}`,
                    color: activeFiltersCount > 0 ? '#59C749' : 'rgba(255,255,255,0.5)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                    <line x1="11" y1="18" x2="13" y2="18" />
                  </svg>
                  Filtres {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                </button>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs px-3 py-2 outline-none cursor-pointer"
                  style={{
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid #004020',
                    color: 'rgba(255,255,255,0.55)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  <option value="pertinence">Plus pertinentes</option>
                  <option value="recentes">Plus récentes</option>
                  <option value="date-proche">Date la plus proche</option>
                  <option value="limite">Date limite bientôt</option>
                </select>
              </div>
            </div>

            {/* À la une */}
            {selectedType === 'Toutes' && !query && activeFiltersCount === 0 && (
              <div className="mb-8">
                <div
                  className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  À la une
                </div>
                <div className="grid sm:grid-cols-3 gap-4 mb-2">
                  {featuredOpps.map((opp: Opportunity) => (
                    <OpportunityCard
                      key={opp.id}
                      opp={opp}
                      onClick={() => handleCardClick(opp)}
                      onSave={() => toggleSaveOpportunity(opp.id)}
                      saved={isOpportunitySaved(opp.id)}
                    />
                  ))}
                </div>
                <div className="h-px w-full my-6" style={{ background: '#004020' }} />
              </div>
            )}

            {/* Explorer par région */}
            {!selectedRegion && activeFiltersCount === 0 && !query && (
              <div className="mb-8">
                <div
                  className="text-[9px] font-bold uppercase tracking-widest mb-3 text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Explorer par région
                </div>
                <div className="flex flex-wrap gap-2">
                  {REGIONS_LIST.map((reg: string) => (
                    <button
                      key={reg}
                      onClick={() => setSelectedRegion(reg)}
                      className="text-[11px] px-3 py-1.5 cursor-pointer transition-all"
                      style={{
                        background: 'rgba(0,0,0,0.2)',
                        border: '1px solid #004020',
                        color: 'rgba(255,255,255,0.4)',
                        fontFamily: 'var(--font-body)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                        e.currentTarget.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#004020';
                        e.currentTarget.style.color = 'rgba(255,255,255,0.4)';
                      }}
                    >
                      {reg}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Cards grid or Empty state */}
            {filteredOpportunities.length === 0 ? (
              <div className="py-20 text-center">
                <div
                  className="text-white/60 font-bold uppercase mb-3"
                  style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}
                >
                  Aucune opportunité ne correspond à ces critères.
                </div>
                <p
                  className="text-white/30 text-sm mb-6"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Essayez d'élargir votre recherche.
                </p>
                <div className="flex justify-center gap-3 flex-wrap">
                  <button
                    onClick={resetAllFilters}
                    className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-opacity"
                    style={{
                      background: '#59C749',
                      color: 'white',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    Réinitialiser les filtres
                  </button>
                  <button
                    onClick={() => setSelectedType('Toutes')}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-widest cursor-pointer hover:bg-white/5 transition-colors"
                    style={{
                      border: '1px solid #004020',
                      color: 'rgba(255,255,255,0.45)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    Voir toutes les opportunités
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-10">
                {filteredOpportunities.map((opp: Opportunity) => (
                  <OpportunityCard
                    key={opp.id}
                    opp={opp}
                    onClick={() => handleCardClick(opp)}
                    onSave={() => toggleSaveOpportunity(opp.id)}
                    saved={isOpportunitySaved(opp.id)}
                  />
                ))}
              </div>
            )}

            {/* Structure CTA */}
            <div
              className="p-8 text-center"
              style={{
                background: '#071A11',
                border: '1px solid #004020',
              }}
            >
              <div
                className="text-[9px] font-bold uppercase tracking-widest mb-3 text-white/25"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Structures sportives
              </div>
              <h3
                className="text-white uppercase mb-3"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(16px, 2vw, 24px)',
                  fontWeight: 800,
                }}
              >
                VOUS REPRÉSENTEZ
                <br />
                UNE STRUCTURE SPORTIVE ?
              </h3>
              <p
                className="text-white/35 text-sm mb-6 max-w-md mx-auto"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Publiez vos détections, essais, recrutements et événements auprès des sportifs
                de TERANGA TALENTS.
              </p>
              <button
                onClick={() => navigate('/inscription')}
                className="px-8 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-opacity"
                style={{
                  background: '#59C749',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Publier une opportunité
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0"
            style={{ background: 'rgba(0,0,0,0.7)' }}
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div
            className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto"
            style={{
              background: '#071A11',
              borderTop: '1px solid #004020',
              paddingBottom: 80,
            }}
          >
            <div
              className="sticky top-0 flex items-center justify-between px-5 py-4"
              style={{
                background: '#071A11',
                borderBottom: '1px solid #004020',
              }}
            >
              <span
                className="text-sm font-bold uppercase tracking-widest text-white"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Filtres {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </span>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="text-white/40 cursor-pointer p-1"
                aria-label="Fermer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="px-5 py-5">
              <OpportunityFilters
                selectedSport={selectedSport}
                selectedRegion={selectedRegion}
                selectedStatut={selectedStatut}
                onSelectSport={setSelectedSport}
                onSelectRegion={setSelectedRegion}
                onSelectStatut={setSelectedStatut}
                onReset={() => {
                  setSelectedRegion('');
                  setSelectedSport('');
                  setSelectedStatut('');
                }}
              />
            </div>

            <div
              className="fixed bottom-0 left-0 right-0 p-4"
              style={{
                background: '#071A11',
                borderTop: '1px solid #004020',
              }}
            >
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3.5 text-sm font-bold uppercase tracking-widest cursor-pointer hover:opacity-90"
                style={{
                  background: '#59C749',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Voir {filteredOpportunities.length} opportunité
                {filteredOpportunities.length > 1 ? 's' : ''}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
