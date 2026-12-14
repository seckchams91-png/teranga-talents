import React, { useState } from 'react';
import { Opportunity } from '../../types/opportunity';
import { OpportunityTypeBadge } from './OpportunityTypeBadge';
import { OpportunityStatusBadge } from './OpportunityStatusBadge';

interface OpportunityCardProps {
  opp: Opportunity;
  onClick: () => void;
  onSave?: () => void;
  saved?: boolean;
  loggedIn?: boolean;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({
  opp,
  onClick,
  onSave,
  saved = false,
}) => {
  const [hovered, setHovered] = useState(false);

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSave) {
      onSave();
    }
  };

  return (
    <article
      className="flex flex-col cursor-pointer overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        background: '#071A11',
        border: hovered ? '1px solid rgba(255,255,255,0.18)' : '1px solid #004020',
        transform: hovered ? 'translateY(-3px)' : 'none',
        transition: 'all 0.2s ease',
        boxShadow: hovered ? '0 12px 40px rgba(0,0,0,0.35)' : 'none',
      }}
    >
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <OpportunityTypeBadge type={opp.type} />
            {opp.demo && (
              <span
                className="text-[8px] uppercase tracking-widest px-1.5 py-0.5"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  color: 'rgba(255,255,255,0.2)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                Démo
              </span>
            )}
          </div>

          <button
            onClick={handleBookmarkClick}
            title={saved ? 'Retirer des favoris' : 'Sauvegarder'}
            className="flex-shrink-0 cursor-pointer transition-colors"
            style={{ color: saved ? '#59C749' : 'rgba(255,255,255,0.25)' }}
            aria-label="Sauvegarder"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={saved ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>

        <h3
          className="text-white font-bold mb-1 leading-tight"
          style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}
        >
          {opp.titre}
        </h3>

        <div
          className="text-white/40 text-xs mb-4 flex items-center gap-1.5"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          <span>{opp.structure}</span>
          {opp.verified && (
            <span className="text-[8px] font-bold" style={{ color: '#59C749' }}>
              ✓
            </span>
          )}
        </div>

        <div className="space-y-1.5 mb-4">
          {[
            { icon: '⚽', v: opp.sport },
            { icon: '📍', v: `${opp.ville} · ${opp.region}` },
            { icon: '📅', v: opp.date },
            { icon: '👤', v: opp.age },
          ].map((item) => (
            <div
              key={item.v}
              className="flex items-center gap-2 text-xs text-white/50"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <span className="opacity-50 w-4 text-center text-[11px]">{item.icon}</span>
              <span>{item.v}</span>
            </div>
          ))}
        </div>

        <div
          className="pt-3 flex items-center justify-between"
          style={{ borderTop: '1px solid #004020' }}
        >
          <OpportunityStatusBadge statut={opp.statut} />
          {opp.dateLimite && opp.statut !== 'Terminée' && (
            <span
              className="text-[9px] text-white/25"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Clôture : {opp.dateLimite}
            </span>
          )}
        </div>
      </div>

      <div className="px-5 pb-4">
        <div className="flex items-center justify-between">
          <span
            className="text-xs font-semibold uppercase tracking-widest transition-colors"
            style={{
              color: hovered ? '#59C749' : 'rgba(255,255,255,0.35)',
              fontFamily: 'var(--font-body)',
            }}
          >
            Voir l'opportunité →
          </span>
          {opp.places && (
            <span
              className="text-[9px] text-white/25"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {opp.places} places
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
