import React, { useState } from 'react';
import { Opportunity } from '../../types/opportunity';
import { Talent } from '../../types/talent';
import { calculateProfileCompletion } from '../../utils/profileCompletion';

interface ApplicationModalProps {
  opp: Opportunity;
  talent: Talent;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (note: string) => void;
  onExploreMore: () => void;
  onViewDashboard: () => void;
}

export const ApplicationModal: React.FC<ApplicationModalProps> = ({
  opp,
  talent,
  isOpen,
  onClose,
  onSubmit,
  onExploreMore,
  onViewDashboard,
}) => {
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const completionPercentage = calculateProfileCompletion(talent);

  const handleSubmit = () => {
    onSubmit(note);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setNote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-5"
      style={{
        background: 'rgba(0,10,5,0.9)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {!submitted ? (
        <div
          className="w-full max-w-md p-8"
          style={{
            background: '#071A11',
            border: '1px solid #004020',
          }}
        >
          <h3
            className="text-white uppercase mb-5"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            Postuler avec mon profil
          </h3>

          <div
            className="flex items-center gap-4 p-4 mb-5"
            style={{
              background: '#002D1B',
              border: '1px solid #004020',
            }}
          >
            <div
              className="w-12 h-12 overflow-hidden flex-shrink-0"
              style={{ background: '#004020' }}
            >
              <img
                src={talent.photo}
                alt={talent.prenom}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div
                className="text-white font-bold"
                style={{ fontFamily: 'var(--font-display)', fontSize: 14 }}
              >
                {talent.prenom} {talent.nom}
              </div>
              <div
                className="text-white/35 text-xs"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {talent.age} ans · {talent.poste} · {talent.club}
              </div>
              <div
                className="text-xs mt-1"
                style={{ color: '#59C749', fontFamily: 'var(--font-body)' }}
              >
                Profil complété à {completionPercentage}% · {talent.videos.length} vidéo
                {talent.videos.length > 1 ? 's' : ''}
              </div>
            </div>
          </div>

          {talent.mineur && (
            <div
              className="mb-4 p-3"
              style={{
                background: 'rgba(227,27,35,0.06)',
                border: '1px solid rgba(227,27,35,0.2)',
              }}
            >
              <p
                className="text-white/45 text-[10px] leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Ce profil est mineur et bénéficie des protections TERANGA TALENTS. Aucune
                coordonnée personnelle ne sera transmise.
              </p>
            </div>
          )}

          {opp.conditions.length > 0 && (
            <div className="mb-4">
              <div
                className="text-[8px] font-bold uppercase tracking-widest mb-2 text-white/25"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Conditions de l'organisateur
              </div>
              <div className="space-y-1.5">
                {opp.conditions.map((cond, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 text-[10px] text-white/45"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    <span style={{ color: '#59C749', flexShrink: 0 }}>·</span>
                    <span>{cond}</span>
                  </div>
                ))}
              </div>
              <div
                className="mt-3 pt-3 text-[8px] text-white/20 italic"
                style={{ borderTop: '1px solid #004020', fontFamily: 'var(--font-body)' }}
              >
                Recommandation TERANGA TALENTS : un profil complet augmente tes chances d'être
                sélectionné.
              </div>
            </div>
          )}

          <p
            className="text-white/35 text-xs mb-4"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Ton profil sportif sera transmis à la structure organisatrice.
          </p>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="Ajouter un court message (facultatif)…"
            className="w-full px-4 py-3 bg-[#071A11] text-white text-xs outline-none transition-all placeholder-white/20 mb-4"
            style={{
              border: '1px solid #004020',
              fontFamily: 'var(--font-body)',
              resize: 'none',
            }}
          />

          <div className="flex gap-3">
            <button
              onClick={handleClose}
              className="flex-1 py-2.5 text-xs text-white/30 hover:text-white/60 cursor-pointer transition-colors"
              style={{ border: '1px solid #004020' }}
            >
              Annuler
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 py-2.5 text-xs font-bold cursor-pointer hover:opacity-90 transition-opacity"
              style={{
                background: '#59C749',
                color: 'white',
                fontFamily: 'var(--font-body)',
              }}
            >
              Envoyer ma candidature
            </button>
          </div>
        </div>
      ) : (
        <div
          className="w-full max-w-sm p-10 text-center"
          style={{
            background: '#071A11',
            border: '1px solid rgba(89,199,73,0.3)',
          }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-5"
            style={{ background: 'rgba(89,199,73,0.15)' }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#59C749"
              strokeWidth="2"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h3
            className="text-white uppercase mb-2"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            Candidature envoyée
          </h3>
          <p
            className="text-white/40 text-sm mb-8"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Ta candidature a bien été transmise à la structure.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => {
                handleClose();
                onExploreMore();
              }}
              className="flex-1 py-2.5 text-xs font-semibold cursor-pointer hover:bg-white/5 transition-colors"
              style={{
                border: '1px solid #004020',
                color: 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font-body)',
              }}
            >
              Continuer à explorer
            </button>
            <button
              onClick={() => {
                handleClose();
                onViewDashboard();
              }}
              className="flex-1 py-2.5 text-xs font-bold cursor-pointer hover:opacity-90 transition-opacity"
              style={{
                background: '#59C749',
                color: 'white',
                fontFamily: 'var(--font-body)',
              }}
            >
              Mes candidatures
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
