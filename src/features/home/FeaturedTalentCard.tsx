import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Talent } from '../../types/talent';
import { VerifiedBadge } from '../../components/Badge';
import { generateSlug } from '../../utils/helpers';
import {
  COLOR_SURFACE_1,
  COLOR_ACCENT,
  COLOR_RED,
  COLOR_WHITE,
  BORDER_SUBTLE,
} from '../../utils/mediaGenerators';

interface FeaturedTalentCardProps {
  talent: Talent;
}

export const FeaturedTalentCard: React.FC<FeaturedTalentCardProps> = ({ talent }) => {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/talent/${generateSlug(talent.id, `${talent.prenom}-${talent.nom}`)}`);
  };

  const stat = talent.stats[0];

  return (
    <div
      className="cursor-pointer flex-shrink-0 w-72 group text-left"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
    >
      <div
        className="relative rounded-sm overflow-hidden mb-3"
        style={{ height: 200, background: COLOR_SURFACE_1 }}
      >
        <img
          src={talent.videos[0]?.thumb || talent.photo}
          alt={`${talent.prenom} ${talent.nom}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{ background: 'rgba(0,0,0,0.5)', opacity: hovered ? 1 : 0 }}
        >
          <div
            className="px-4 py-2 text-xs font-bold uppercase tracking-widest cursor-pointer"
            style={{ background: COLOR_ACCENT, color: 'white', fontFamily: 'var(--font-body)' }}
          >
            Voir le profil
          </div>
        </div>

        {talent.duree_video && (
          <div
            className="absolute bottom-2 right-2 text-[10px] px-1.5 py-0.5 font-semibold"
            style={{
              background: 'rgba(0,0,0,0.8)',
              color: 'white',
              fontFamily: 'var(--font-body)',
            }}
          >
            {talent.duree_video}
          </div>
        )}

        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 pointer-events-none"
          style={{ opacity: hovered ? 0 : 0.8 }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(4px)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        <div className="absolute top-2 left-2 flex gap-1">
          {talent.mineur && (
            <span
              className="text-[9px] px-1.5 py-0.5 font-bold uppercase"
              style={{ background: COLOR_RED, color: 'white' }}
            >
              -18
            </span>
          )}
        </div>

        <div className="absolute top-2 right-2">
          {talent.verified && <VerifiedBadge />}
        </div>
      </div>

      <div className="flex items-start justify-between gap-2 mb-1">
        <div>
          <h3
            className="text-white font-bold uppercase text-base leading-snug group-hover:text-teranga-light transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {talent.prenom} {talent.nom}
          </h3>
          <p
            className="text-white/40 text-xs"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {talent.poste} · {talent.age} ans
          </p>
        </div>
      </div>

      <div
        className="text-[11px] text-white/30 truncate mb-3"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {talent.club} · {talent.division}
      </div>

      {stat && (
        <div
          className="flex items-center gap-3 pt-2.5"
          style={{ borderTop: `1px solid ${BORDER_SUBTLE}`, fontFamily: 'var(--font-body)' }}
        >
          <div className="text-[10px]">
            <span className="font-bold text-white" style={{ color: COLOR_WHITE }}>
              {stat.matchs}
            </span>{' '}
            <span className="text-white/30 uppercase">Matchs</span>
          </div>
          <div className="text-[10px]">
            <span className="font-bold text-white" style={{ color: COLOR_WHITE }}>
              {stat.buts}
            </span>{' '}
            <span className="text-white/30 uppercase">Buts</span>
          </div>
          <div className="text-[10px]">
            <span className="font-bold text-white" style={{ color: COLOR_WHITE }}>
              {stat.passes}
            </span>{' '}
            <span className="text-white/30 uppercase">Passes</span>
          </div>
        </div>
      )}
    </div>
  );
};
