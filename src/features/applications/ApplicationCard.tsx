import React from 'react';
import { CandidateApplication } from '../../types/application';
import { Talent } from '../../types/talent';
import { Shortlist } from '../../types/shortlist';
import { ApplicationStatusBadge } from './ApplicationStatusBadge';
import { calculateProfileCompletion } from '../../utils/profileCompletion';

interface ApplicationCardProps {
  application: CandidateApplication;
  talent: Talent;
  shortlists: Shortlist[];
  onSelect: () => void;
  isSelected?: boolean;
}

export const ApplicationCard: React.FC<ApplicationCardProps> = ({
  application,
  talent,
  shortlists,
  onSelect,
  isSelected = false,
}) => {
  const completionPercentage = calculateProfileCompletion(talent);

  // Find shortlists this application belongs to
  const appShortlists = shortlists.filter((sl) =>
    application.shortlistIds.includes(sl.id)
  );

  return (
    <div
      onClick={onSelect}
      className={`p-4 cursor-pointer transition-all ${
        isSelected ? 'ring-1 ring-[#59C749]' : 'hover:border-white/20'
      }`}
      style={{
        background: isSelected ? 'rgba(89, 199, 73, 0.08)' : '#071A11',
        border: '1px solid #004020',
      }}
    >
      <div className="flex items-start gap-3.5">
        <div className="relative flex-shrink-0">
          <img
            src={talent.photo}
            alt={talent.prenom}
            className="w-12 h-12 object-cover"
            style={{ border: '1px solid rgba(255,255,255,0.08)' }}
          />
          {talent.mineur && (
            <div className="absolute -bottom-1 -right-1">
              <span
                className="text-[8px] px-1 py-0.2 font-bold uppercase"
                style={{ background: '#E31B23', color: 'white' }}
              >
                -18
              </span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h4
              className="text-white font-bold text-sm truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {talent.prenom} {talent.nom}
            </h4>
            <ApplicationStatusBadge statut={application.statut} />
          </div>

          <div
            className="text-white/40 text-xs flex items-center gap-1.5 mb-2 truncate"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <span>{talent.poste}</span>
            <span>·</span>
            <span>{talent.age} ans</span>
            <span>·</span>
            <span>{talent.club}</span>
          </div>

          {/* Indicators row: completion, videos, submission date */}
          <div className="flex items-center justify-between text-[10px] text-white/30 pt-2 border-t border-white/5">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#59C749]" />
                <span style={{ color: '#59C749' }}>{completionPercentage}%</span> profil
              </span>
              <span>·</span>
              <span>
                {talent.videos.length} vidéo{talent.videos.length > 1 ? 's' : ''}
              </span>
            </div>
            <span>{new Date(application.dateSoumission).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span>
          </div>

          {/* Shortlists chips if any */}
          {appShortlists.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2.5">
              {appShortlists.map((sl) => (
                <span
                  key={sl.id}
                  className="text-[8px] px-1.5 py-0.5 uppercase tracking-wider font-semibold"
                  style={{
                    background: `${sl.couleur || '#59C749'}20`,
                    color: sl.couleur || '#59C749',
                    border: `1px solid ${sl.couleur || '#59C749'}40`,
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {sl.nom}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
