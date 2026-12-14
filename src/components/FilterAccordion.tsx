import React from 'react';
import { BORDER_SUBTLE } from '../utils/mediaGenerators';

interface FilterAccordionProps {
  title: string;
  children: React.ReactNode;
}

export const FilterAccordion: React.FC<FilterAccordionProps> = ({ title, children }) => {
  return (
    <div className="pb-5 mb-5" style={{ borderBottom: `1px solid ${BORDER_SUBTLE}` }}>
      <div
        className="text-[9px] font-bold uppercase tracking-widest mb-3 text-white/35"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {title}
      </div>
      {children}
    </div>
  );
};
