import React from 'react';
import { ApplicationStatus } from '../../types/application';

interface ApplicationStatusBadgeProps {
  statut: ApplicationStatus;
  size?: 'sm' | 'md';
}

const STATUS_CONFIG: Record<ApplicationStatus, { bg: string; color: string; border: string }> = {
  'Nouvelle': {
    bg: 'rgba(59, 130, 246, 0.15)',
    color: '#60a5fa',
    border: 'rgba(59, 130, 246, 0.3)',
  },
  'À étudier': {
    bg: 'rgba(245, 158, 11, 0.15)',
    color: '#fbbf24',
    border: 'rgba(245, 158, 11, 0.3)',
  },
  'Présélectionnée': {
    bg: 'rgba(89, 199, 73, 0.18)',
    color: '#59C749',
    border: 'rgba(89, 199, 73, 0.4)',
  },
  'Invitée': {
    bg: 'rgba(89, 199, 73, 0.22)',
    color: '#59C749',
    border: '#59C749',
  },
  'Refusée': {
    bg: 'rgba(255, 255, 255, 0.05)',
    color: 'rgba(255, 255, 255, 0.4)',
    border: 'rgba(255, 255, 255, 0.1)',
  },
};

export const ApplicationStatusBadge: React.FC<ApplicationStatusBadgeProps> = ({
  statut,
  size = 'sm',
}) => {
  const config = STATUS_CONFIG[statut] || STATUS_CONFIG['Nouvelle'];

  const padding = size === 'sm' ? 'px-2 py-0.5 text-[9px]' : 'px-3 py-1 text-xs';

  return (
    <span
      className={`${padding} font-bold uppercase tracking-widest inline-flex items-center gap-1.5`}
      style={{
        background: config.bg,
        color: config.color,
        border: `1px solid ${config.border}`,
        fontFamily: 'var(--font-body)',
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{ background: config.color }}
      />
      {statut}
    </span>
  );
};
