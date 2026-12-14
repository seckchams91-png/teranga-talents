import React from 'react';
import { COLOR_ACCENT, COLOR_WHITE } from '../utils/mediaGenerators';

interface SectionHeaderProps {
  label: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  titleAccent,
  subtitle,
}) => {
  return (
    <div className="reveal mb-12">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-6 h-px" style={{ background: COLOR_ACCENT }} />
        <span
          className="text-[10px] font-semibold tracking-widest uppercase text-white/40"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {label}
        </span>
      </div>
      <h2
        className="uppercase text-white"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(28px,4vw,50px)',
          fontWeight: 800,
          lineHeight: 1.05,
        }}
      >
        {title}
        {titleAccent && (
          <>
            <br />
            <span style={{ color: COLOR_WHITE }}>{titleAccent}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p
          className="text-white/40 text-sm mt-4 max-w-xl leading-relaxed"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
