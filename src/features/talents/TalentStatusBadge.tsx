import React from 'react';
import { TalentStatus } from '../../types/talent';
import { COLOR_ACCENT, COLOR_YELLOW } from '../../utils/mediaGenerators';

export const TalentStatusBadge: React.FC<{ statut: TalentStatus | string }> = ({ statut }) => {
  const stylesMap: Record<string, { bg: string; c: string }> = {
    'Sous contrat': { bg: 'rgba(89,199,73,0.12)', c: COLOR_ACCENT },
    'Agent libre': { bg: 'rgba(227,27,35,0.12)', c: '#f87171' },
    'Recherche un agent': { bg: 'rgba(89,199,73,0.1)', c: COLOR_YELLOW },
  };

  const current = stylesMap[statut] || { bg: 'rgba(255,255,255,0.08)', c: '#ffffff' };

  return (
    <span
      className="text-[10px] font-semibold px-2.5 py-1 rounded-sm uppercase tracking-wide whitespace-nowrap"
      style={{
        background: current.bg,
        color: current.c,
        fontFamily: 'var(--font-body)',
      }}
    >
      {statut}
    </span>
  );
};
