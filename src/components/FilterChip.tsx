import React from 'react';
import {
  BORDER_SUBTLE,
  BORDER_YELLOW_SUBTLE,
  COLOR_WHITE,
} from '../utils/mediaGenerators';

interface FilterChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export const FilterChip: React.FC<FilterChipProps> = ({ label, active, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-[11px] px-3 py-1.5 cursor-pointer transition-all font-medium"
      style={{
        fontFamily: 'var(--font-body)',
        background: active ? 'rgba(89,199,73,0.08)' : 'rgba(255,255,255,0.04)',
        border: active ? `1px solid ${BORDER_YELLOW_SUBTLE}` : `1px solid ${BORDER_SUBTLE}`,
        color: active ? COLOR_WHITE : 'rgba(255,255,255,0.5)',
      }}
    >
      {label}
    </button>
  );
};
