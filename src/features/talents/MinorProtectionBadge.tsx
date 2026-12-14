import React from 'react';

export const MinorProtectionBadge: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <span
      title="Les coordonnées personnelles sont protégées. Tout contact professionnel doit passer par un représentant autorisé."
      className={`text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 cursor-help ${className}`}
      style={{
        background: 'rgba(227,27,35,0.85)',
        color: 'white',
        fontFamily: 'var(--font-body)',
      }}
    >
      Mineur protégé
    </span>
  );
};
