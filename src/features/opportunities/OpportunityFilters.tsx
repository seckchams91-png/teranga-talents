import React from 'react';
import { REGIONS_LIST } from '../../data/regions';

interface OpportunityFiltersProps {
  selectedSport: string;
  selectedRegion: string;
  selectedStatut: string;
  onSelectSport: (sport: string) => void;
  onSelectRegion: (region: string) => void;
  onSelectStatut: (statut: string) => void;
  onReset: () => void;
}

const SPORTS = ['Football', 'Basketball', 'Athlétisme', 'Lutte', 'Natation'];
const STATUTS = ['Ouverte', 'Bientôt clôturée', 'Terminée'];

export const OpportunityFilters: React.FC<OpportunityFiltersProps> = ({
  selectedSport,
  selectedRegion,
  selectedStatut,
  onSelectSport,
  onSelectRegion,
  onSelectStatut,
  onReset,
}) => {
  const activeCount = [selectedSport, selectedRegion, selectedStatut].filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Sport */}
      <div>
        <div
          className="text-[9px] font-bold uppercase tracking-widest mb-2 text-white/30"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Sport
        </div>
        <div className="flex flex-wrap gap-2">
          {SPORTS.map((sport: string) => {
            const isSelected = selectedSport === sport;
            return (
              <button
                key={sport}
                onClick={() => onSelectSport(isSelected ? '' : sport)}
                className="text-[11px] px-3 py-1.5 cursor-pointer transition-all"
                style={{
                  fontFamily: 'var(--font-body)',
                  background: isSelected ? 'rgba(89,199,73,0.12)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${isSelected ? '#59C74980' : '#004020'}`,
                  color: isSelected ? '#59C749' : 'rgba(255,255,255,0.45)',
                }}
              >
                {sport}
              </button>
            );
          })}
        </div>
      </div>

      {/* Région */}
      <div>
        <div
          className="text-[9px] font-bold uppercase tracking-widest mb-2 text-white/30"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Région
        </div>
        <div className="flex flex-wrap gap-2">
          {REGIONS_LIST.map((reg: string) => {
            const isSelected = selectedRegion === reg;
            return (
              <button
                key={reg}
                onClick={() => onSelectRegion(isSelected ? '' : reg)}
                className="text-[11px] px-3 py-1.5 cursor-pointer transition-all"
                style={{
                  fontFamily: 'var(--font-body)',
                  background: isSelected ? 'rgba(89,199,73,0.12)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${isSelected ? '#59C74980' : '#004020'}`,
                  color: isSelected ? '#59C749' : 'rgba(255,255,255,0.45)',
                }}
              >
                {reg}
              </button>
            );
          })}
        </div>
      </div>

      {/* Statut */}
      <div>
        <div
          className="text-[9px] font-bold uppercase tracking-widest mb-2 text-white/30"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Statut
        </div>
        <div className="flex flex-wrap gap-2">
          {STATUTS.map((statut: string) => {
            const isSelected = selectedStatut === statut;
            return (
              <button
                key={statut}
                onClick={() => onSelectStatut(isSelected ? '' : statut)}
                className="text-[11px] px-3 py-1.5 cursor-pointer transition-all"
                style={{
                  fontFamily: 'var(--font-body)',
                  background: isSelected ? 'rgba(89,199,73,0.12)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${isSelected ? '#59C74980' : '#004020'}`,
                  color: isSelected ? '#59C749' : 'rgba(255,255,255,0.45)',
                }}
              >
                {statut}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reset button */}
      {activeCount > 0 && (
        <button
          onClick={onReset}
          className="text-[10px] uppercase tracking-widest cursor-pointer text-white/30 hover:text-white transition-colors"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Réinitialiser les filtres
        </button>
      )}
    </div>
  );
};
