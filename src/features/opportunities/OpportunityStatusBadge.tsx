import React from 'react';
import { OpportunityStatus } from '../../types/opportunity';

interface OpportunityStatusBadgeProps {
  statut: OpportunityStatus | string;
}

export function getStatusStyle(statut: OpportunityStatus | string) {
  if (statut === 'Ouverte') {
    return { bg: 'rgba(89,199,73,0.12)', color: '#59C749' };
  }
  if (statut === 'Bientôt clôturée') {
    return { bg: 'rgba(255,165,0,0.12)', color: '#FFA500' };
  }
  return { bg: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.3)' };
}

export const OpportunityStatusBadge: React.FC<OpportunityStatusBadgeProps> = ({ statut }) => {
  const style = getStatusStyle(statut);

  return (
    <span
      className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5"
      style={{
        background: style.bg,
        color: style.color,
        border: `1px solid ${style.color}30`,
        fontFamily: 'var(--font-body)',
      }}
    >
      {statut}
    </span>
  );
};
