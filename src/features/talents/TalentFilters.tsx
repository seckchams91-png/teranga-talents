import React from 'react';
import { FilterAccordion } from '../../components/FilterAccordion';
import { FilterChip } from '../../components/FilterChip';
import { POSITIONS, DIVISIONS, CITIES } from '../../data/sports';

export interface TalentFilterCriteria {
  search: string;
  ageGroup: string;
  region: string;
  poste: string;
  pied: string;
  niveau: string;
  statut: string;
  verified: boolean;
  withVideo: boolean;
}

interface TalentFiltersProps {
  filters: TalentFilterCriteria;
  setFilters: React.Dispatch<React.SetStateAction<TalentFilterCriteria>>;
}

export const TalentFilters: React.FC<TalentFiltersProps> = ({ filters, setFilters }) => {
  const updateField = (field: keyof TalentFilterCriteria, value: unknown) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const ageOptions = [
    { label: '13–15 ans' },
    { label: '16–17 ans' },
    { label: '18–20 ans' },
    { label: '21+' },
  ];

  const statusOptions = ['Sous contrat', 'Agent libre', 'Recherche un agent'];
  const footOptions = ['Droit', 'Gauche', 'Ambidextre'];

  return (
    <div className="text-white">
      <FilterAccordion title="Âge">
        <div className="flex flex-wrap gap-2">
          {ageOptions.map((opt) => (
            <FilterChip
              key={opt.label}
              label={opt.label}
              active={filters.ageGroup === opt.label}
              onClick={() =>
                updateField('ageGroup', filters.ageGroup === opt.label ? '' : opt.label)
              }
            />
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Région">
        <div className="flex flex-wrap gap-2">
          {CITIES.map((city) => (
            <FilterChip
              key={city}
              label={city}
              active={filters.region === city}
              onClick={() =>
                updateField('region', filters.region === city ? '' : city)
              }
            />
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Poste">
        <div className="flex flex-wrap gap-2">
          {POSITIONS.map((pos) => (
            <FilterChip
              key={pos}
              label={pos}
              active={filters.poste === pos}
              onClick={() =>
                updateField('poste', filters.poste === pos ? '' : pos)
              }
            />
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Pied dominant">
        <div className="flex gap-2">
          {footOptions.map((foot) => (
            <FilterChip
              key={foot}
              label={foot}
              active={filters.pied === foot}
              onClick={() =>
                updateField('pied', filters.pied === foot ? '' : foot)
              }
            />
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Niveau">
        <div className="flex flex-wrap gap-2">
          {DIVISIONS.map((div) => (
            <FilterChip
              key={div}
              label={div}
              active={filters.niveau === div}
              onClick={() =>
                updateField('niveau', filters.niveau === div ? '' : div)
              }
            />
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Statut">
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((stat) => (
            <FilterChip
              key={stat}
              label={stat}
              active={filters.statut === stat}
              onClick={() =>
                updateField('statut', filters.statut === stat ? '' : stat)
              }
            />
          ))}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Profil">
        <div className="flex flex-wrap gap-2">
          <FilterChip
            label="Vérifié"
            active={filters.verified}
            onClick={() => updateField('verified', !filters.verified)}
          />
          <FilterChip
            label="Avec vidéo"
            active={filters.withVideo}
            onClick={() => updateField('withVideo', !filters.withVideo)}
          />
        </div>
      </FilterAccordion>
    </div>
  );
};
