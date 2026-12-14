import React from 'react';
import { hasMinimumApplicationData, calculateProfileCompletion } from '../../utils/profileCompletion';
import { Talent } from '../../types/talent';

interface IncompleteProfileModalProps {
  talent: Talent | null;
  isOpen: boolean;
  onClose: () => void;
  onCompleteProfile: () => void;
  onContinueAnyway: () => void;
}

export const IncompleteProfileModal: React.FC<IncompleteProfileModalProps> = ({
  talent,
  isOpen,
  onClose,
  onCompleteProfile,
  onContinueAnyway,
}) => {
  if (!isOpen || !talent) return null;

  const completionPercentage = calculateProfileCompletion(talent);
  const canContinue = hasMinimumApplicationData(talent);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-5"
      style={{
        background: 'rgba(0,10,5,0.9)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div
        className="w-full max-w-md p-8"
        style={{
          background: '#071A11',
          border: '1px solid #004020',
        }}
      >
        <h3
          className="text-white uppercase mb-2"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 15,
            fontWeight: 700,
          }}
        >
          Ton profil est encore incomplet.
        </h3>

        <p
          className="text-white/40 text-xs leading-relaxed mb-5"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Complète ton profil sportif pour présenter un dossier plus solide à la structure.
        </p>

        <div className="flex items-center justify-between mb-2">
          <span
            className="text-white/30 text-xs"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Profil complété
          </span>
          <span
            className="text-xs font-bold"
            style={{ color: '#59C749', fontFamily: 'var(--font-body)' }}
          >
            {completionPercentage}%
          </span>
        </div>

        <div
          className="h-1.5 w-full mb-6"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        >
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${completionPercentage}%`,
              background: '#59C749',
            }}
          />
        </div>

        {!canContinue && (
          <p
            className="text-white/50 text-xs leading-relaxed mb-4"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Certaines informations indispensables manquent pour transmettre ta candidature.
          </p>
        )}

        <div className="space-y-3">
          <button
            onClick={onCompleteProfile}
            className="w-full py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-all"
            style={{
              background: '#59C749',
              color: 'white',
              fontFamily: 'var(--font-body)',
            }}
          >
            Compléter mon profil
          </button>

          {canContinue && (
            <button
              onClick={onContinueAnyway}
              className="w-full py-3 text-xs font-semibold uppercase tracking-widest cursor-pointer hover:bg-white/5 transition-all"
              style={{
                border: '1px solid #004020',
                color: 'rgba(255,255,255,0.4)',
                fontFamily: 'var(--font-body)',
              }}
            >
              Continuer quand même
            </button>
          )}

          <button
            onClick={onClose}
            className="w-full py-2 text-xs text-white/25 hover:text-white/50 cursor-pointer transition-colors"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
};
