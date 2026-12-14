import React from 'react';
import { OpportunityType } from '../../types/opportunity';

interface OpportunityTypeBadgeProps {
  type: OpportunityType | string;
}

const TYPE_COLORS: Record<string, string> = {
  'Détection': '#59C749',
  'Essai': '#59C749',
  'Recrutement': '#3b82f6',
  'Tournoi': '#8b5cf6',
  'Stage': '#f59e0b',
  'Camp': '#06b6d4',
  'Programme': '#ec4899',
};

export const OpportunityTypeBadge: React.FC<OpportunityTypeBadgeProps> = ({ type }) => {
  const color = TYPE_COLORS[type] || '#59C749';

  return (
    <span
      className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5"
      style={{
        background: `${color}18`,
        color: color,
        fontFamily: 'var(--font-body)',
      }}
    >
      {type}
    </span>
  );
};
