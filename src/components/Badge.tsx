import React from 'react';
import { COLOR_ACCENT } from '../utils/mediaGenerators';

export const VerifiedBadge: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-sm uppercase tracking-wide ${className}`}
      style={{
        background: 'rgba(89,199,73,0.2)',
        color: COLOR_ACCENT,
        border: '1px solid rgba(89,199,73,0.3)',
        fontFamily: 'var(--font-body)',
      }}
    >
      ✓ Vérifié
    </span>
  );
};
