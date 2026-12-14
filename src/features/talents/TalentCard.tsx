import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Talent } from '../../types/talent';
import { VerifiedBadge } from '../../components/Badge';
import { TalentStatusBadge } from './TalentStatusBadge';
import { MinorProtectionBadge } from './MinorProtectionBadge';
import { useAuth } from '../../context/AuthContext';
import { useSaved } from '../../context/SavedContext';
import { generateSlug } from '../../utils/helpers';
import {
  COLOR_SURFACE_1,
  COLOR_WHITE,
  COLOR_YELLOW,
  BORDER_SUBTLE,
  BORDER_YELLOW_SUBTLE,
} from '../../utils/mediaGenerators';

interface TalentCardProps {
  talent: Talent;
}

export const TalentCard: React.FC<TalentCardProps> = ({ talent }) => {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  const { loggedIn } = useAuth();
  const { isTalentSaved, toggleSaveTalent } = useSaved();

  const saved = isTalentSaved(talent.id);

  const handleClick = () => {
    navigate(`/talent/${generateSlug(talent.id, `${talent.prenom}-${talent.nom}`)}`);
  };

  const handleToggleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!loggedIn) {
      navigate('/connexion');
      return;
    }
    toggleSaveTalent(talent.id);
  };

  const stat = talent.stats[0];

  return (
    <article
      className="group cursor-pointer flex flex-col overflow-hidden text-left"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      style={{
        background: COLOR_SURFACE_1,
        border: hovered ? `1px solid ${BORDER_YELLOW_SUBTLE}` : `1px solid ${BORDER_SUBTLE}`,
        borderRadius: 4,
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'all 0.25s ease',
        boxShadow: hovered ? '0 16px 48px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      <div className="relative overflow-hidden" style={{ height: 220, flexShrink: 0 }}>
        <img
          src={talent.videos[0]?.thumb ?? talent.photo}
          alt={`${talent.prenom} ${talent.nom}`}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(7,26,17,0.95) 0%, rgba(7,26,17,0.3) 50%, transparent 100%)',
          }}
        />

        {talent.videos.length > 0 && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {talent.mineur && <MinorProtectionBadge />}
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-2">
          {talent.verified && <VerifiedBadge />}
          <button
            type="button"
            onClick={handleToggleFav}
            title={
              loggedIn
                ? saved
                  ? 'Retirer des favoris'
                  : 'Ajouter aux favoris'
                : 'Connectez-vous pour ajouter aux favoris'
            }
            className="w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer"
            style={{
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(4px)',
              color: saved ? COLOR_WHITE : 'rgba(255,255,255,0.5)',
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill={saved ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        <div className="absolute bottom-3 left-4 right-4">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-[10px] font-semibold px-2 py-0.5 uppercase tracking-wide"
              style={{
                background: 'rgba(89,199,73,0.7)',
                color: 'white',
                fontFamily: 'var(--font-body)',
              }}
            >
              {talent.discipline}
            </span>
            <span
              className="text-white/60 text-[10px]"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {talent.poste}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3
              className="text-white uppercase leading-tight"
              style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700 }}
            >
              {talent.prenom} {talent.nom}
            </h3>
            <TalentStatusBadge statut={talent.statut} />
          </div>
          <div
            className="text-white/40 text-xs mt-1"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {talent.age} ans · {talent.ville} · {talent.club}
          </div>
        </div>

        {stat && (
          <div
            className="flex gap-0 pt-3"
            style={{ borderTop: `1px solid ${BORDER_SUBTLE}` }}
          >
            {[
              { v: stat.buts, l: 'Buts' },
              { v: stat.passes, l: 'Passes' },
              { v: stat.matchs, l: 'Matchs' },
            ].map((s, idx) => (
              <div
                key={s.l}
                className={`flex-1 text-center ${idx > 0 ? 'border-l' : ''}`}
                style={{ borderColor: BORDER_SUBTLE }}
              >
                <div
                  className="font-black leading-none"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 20,
                    color: COLOR_WHITE,
                  }}
                >
                  {s.v}
                </div>
                <div
                  className="text-[9px] uppercase tracking-widest mt-0.5 text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-auto pt-2">
          <div
            className="flex items-center gap-3 text-[10px] text-white/25"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {talent.videos.length > 0 && (
              <span>
                {talent.videos.length} vidéo{talent.videos.length > 1 ? 's' : ''}
              </span>
            )}
            {talent.videos[0] && (
              <span>{talent.videos[0].vues.toLocaleString('fr-FR')} vues</span>
            )}
          </div>
          <span
            className="text-[10px] font-semibold uppercase tracking-widest transition-colors"
            style={{
              color: hovered ? COLOR_YELLOW : 'rgba(255,255,255,0.4)',
              fontFamily: 'var(--font-body)',
            }}
          >
            Voir le profil →
          </span>
        </div>
      </div>
    </article>
  );
};
