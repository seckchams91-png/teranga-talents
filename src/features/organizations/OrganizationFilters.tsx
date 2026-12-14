import React from 'react';
import { OrganizationFiltersState } from '../../types/organization';

export const SENEGAL_REGIONS = [
  'Dakar',
  'Thiès',
  'Saint-Louis',
  'Kaolack',
  'Ziguinchor',
  'Diourbel',
  'Fatick',
  'Kaffrine',
  'Kédougou',
  'Kolda',
  'Louga',
  'Matam',
  'Sédhiou',
  'Tambacounda',
];

export const SPORT_OPTIONS = [
  'Football',
  'Basketball',
  'Athlétisme',
  'Lutte',
];

export const AGE_CATEGORIES = [
  'U13',
  'U15',
  'U17',
  'U19',
  'U20',
  'Senior',
];

interface OrganizationFiltersProps {
  filters: OrganizationFiltersState;
  onFilterChange: (updated: Partial<OrganizationFiltersState>) => void;
  onReset: () => void;
  totalResults: number;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const OrganizationFilters: React.FC<OrganizationFiltersProps> = ({
  filters,
  onFilterChange,
  onReset,
  totalResults,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const activeCount = [
    filters.sport !== 'all',
    filters.region !== 'all',
    filters.ville.trim() !== '',
    filters.categorieAge !== 'all',
    filters.verifiedOnly,
    filters.withOpportunitiesOnly,
    filters.withTalentsOnly,
  ].filter(Boolean).length;

  const content = (
    <div className="space-y-6">
      {/* Header with active filters count and reset */}
      <div className="flex items-center justify-between pb-4 border-b border-[#004020]">
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-bold uppercase tracking-widest text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Filtres
          </span>
          {activeCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-[#59C749] text-white text-[10px] font-bold flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-[11px] text-[#59C749] hover:underline cursor-pointer font-medium"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Réinitialiser
          </button>
        )}
      </div>

      {/* 1. Sport */}
      <div className="space-y-2">
        <label
          className="text-[11px] font-bold uppercase tracking-wider text-white/50 block"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Sport
        </label>
        <select
          value={filters.sport}
          onChange={(e) => onFilterChange({ sport: e.target.value })}
          className="w-full p-2.5 bg-[#071A11] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749] transition-colors"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          <option value="all">Tous les sports</option>
          {SPORT_OPTIONS.map((sport) => (
            <option key={sport} value={sport}>
              {sport}
            </option>
          ))}
        </select>
      </div>

      {/* 2. Région */}
      <div className="space-y-2">
        <label
          className="text-[11px] font-bold uppercase tracking-wider text-white/50 block"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Région (Sénégal)
        </label>
        <select
          value={filters.region}
          onChange={(e) => onFilterChange({ region: e.target.value })}
          className="w-full p-2.5 bg-[#071A11] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749] transition-colors"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          <option value="all">Toutes les régions (14)</option>
          {SENEGAL_REGIONS.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
      </div>

      {/* 3. Ville */}
      <div className="space-y-2">
        <label
          className="text-[11px] font-bold uppercase tracking-wider text-white/50 block"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Ville
        </label>
        <input
          type="text"
          value={filters.ville}
          onChange={(e) => onFilterChange({ ville: e.target.value })}
          placeholder="Ex : Thiès, Dakar, Saint-Louis…"
          className="w-full p-2.5 bg-[#071A11] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749] transition-colors placeholder-white/20"
          style={{ fontFamily: 'var(--font-body)' }}
        />
      </div>

      {/* 4. Catégorie d'âge */}
      <div className="space-y-2">
        <label
          className="text-[11px] font-bold uppercase tracking-wider text-white/50 block"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Catégorie d’âge
        </label>
        <select
          value={filters.categorieAge}
          onChange={(e) => onFilterChange({ categorieAge: e.target.value })}
          className="w-full p-2.5 bg-[#071A11] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749] transition-colors"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          <option value="all">Toutes catégories</option>
          {AGE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* 5. Toggles / Checkboxes */}
      <div className="space-y-3 pt-2 border-t border-[#004020]">
        <label className="flex items-center gap-2.5 cursor-pointer text-xs text-white/80 hover:text-white transition-colors">
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(e) => onFilterChange({ verifiedOnly: e.target.checked })}
            className="w-4 h-4 rounded accent-[#59C749] bg-[#071A11] border-[#004020] cursor-pointer"
          />
          <span style={{ fontFamily: 'var(--font-body)' }}>Structure vérifiée</span>
        </label>

        <label className="flex items-center gap-2.5 cursor-pointer text-xs text-white/80 hover:text-white transition-colors">
          <input
            type="checkbox"
            checked={filters.withOpportunitiesOnly}
            onChange={(e) => onFilterChange({ withOpportunitiesOnly: e.target.checked })}
            className="w-4 h-4 rounded accent-[#59C749] bg-[#071A11] border-[#004020] cursor-pointer"
          />
          <span style={{ fontFamily: 'var(--font-body)' }}>Avec opportunités actives</span>
        </label>

        <label className="flex items-center gap-2.5 cursor-pointer text-xs text-white/80 hover:text-white transition-colors">
          <input
            type="checkbox"
            checked={filters.withTalentsOnly}
            onChange={(e) => onFilterChange({ withTalentsOnly: e.target.checked })}
            className="w-4 h-4 rounded accent-[#59C749] bg-[#071A11] border-[#004020] cursor-pointer"
          />
          <span style={{ fontFamily: 'var(--font-body)' }}>Avec talents associés</span>
        </label>
      </div>
    </div>
  );

  // Desktop sidebar rendering
  return (
    <>
      <div className="hidden lg:block w-72 flex-shrink-0">
        <div className="sticky top-28 p-5 bg-[#002D1B]/70 border border-[#004020]">
          {content}
        </div>
      </div>

      {/* Mobile Drawer / Bottom Sheet */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div
            className="w-full max-h-[85vh] bg-[#002012] border-t border-[#004020] p-6 overflow-y-auto"
            style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#004020]">
              <h3
                className="text-white font-bold text-base uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Filtres de recherche ({totalResults} résultat{totalResults > 1 ? 's' : ''})
              </h3>
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 text-white/50 hover:text-white"
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>

            {content}

            <div className="mt-8 pt-4 border-t border-[#004020]">
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-full py-3 bg-[#59C749] hover:bg-[#4eb53f] text-white font-bold text-xs uppercase tracking-widest cursor-pointer transition-colors"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Afficher les {totalResults} structure{totalResults > 1 ? 's' : ''}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
