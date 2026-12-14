import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSaved } from '../context/SavedContext';
import { OPPORTUNITIES } from '../data/opportunities';
import { OpportunityCard } from '../features/opportunities/OpportunityCard';
import { OpportunityTypeBadge } from '../features/opportunities/OpportunityTypeBadge';
import { OpportunityStatusBadge } from '../features/opportunities/OpportunityStatusBadge';
import { IncompleteProfileModal } from '../features/opportunities/IncompleteProfileModal';
import { ApplicationModal } from '../features/opportunities/ApplicationModal';
import { Footer } from '../components/Footer';
import { extractIdFromSlug, generateSlug } from '../utils/helpers';
import { calculateProfileCompletion } from '../utils/profileCompletion';
import { Opportunity } from '../types/opportunity';

export const OpportunityDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { loggedIn, role, currentTalent } = useAuth();
  const { isOpportunitySaved, toggleSaveOpportunity, submitApplication } = useSaved();

  const [incompleteModalOpen, setIncompleteModalOpen] = useState(false);
  const [applyModalOpen, setApplyModalOpen] = useState(false);

  const oppId = extractIdFromSlug(slug);
  const opp = useMemo(() => {
    return OPPORTUNITIES.find((o: Opportunity) => o.id === oppId) || OPPORTUNITIES[0];
  }, [oppId]);

  const similarOpps = useMemo(() => {
    return OPPORTUNITIES.filter(
      (o: Opportunity) =>
        o.id !== opp.id &&
        (o.sport === opp.sport || o.region === opp.region || o.type === opp.type)
    ).slice(0, 3);
  }, [opp]);

  const completionPercentage = currentTalent
    ? calculateProfileCompletion(currentTalent)
    : 0;

  const handleApplyClick = () => {
    if (!loggedIn || role !== 'talent') {
      navigate('/connexion');
      return;
    }

    if (completionPercentage < 60) {
      setIncompleteModalOpen(true);
    } else {
      setApplyModalOpen(true);
    }
  };

  const handleSaveToggle = () => {
    if (!loggedIn) {
      navigate('/connexion');
      return;
    }
    toggleSaveOpportunity(opp.id);
  };

  const isSaved = isOpportunitySaved(opp.id);

  const handleSelectSimilar = (targetOpp: Opportunity) => {
    navigate(`/opportunites/${generateSlug(targetOpp.id, targetOpp.titre)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const keyInfoItems = [
    { l: 'Date', v: opp.date },
    { l: 'Lieu', v: `${opp.ville}, ${opp.region}` },
    { l: 'Sport', v: opp.sport },
    { l: 'Âge', v: opp.age },
    { l: 'Niveau', v: opp.niveau },
    { l: 'Date limite', v: opp.dateLimite || 'Non précisée' },
    ...(opp.places ? [{ l: 'Places', v: `${opp.places} places` }] : []),
    { l: 'Statut', v: opp.statut },
  ];

  return (
    <div className="min-h-screen pb-32" style={{ background: '#071A11' }}>
      {/* Header Banner */}
      <div style={{ background: '#004020' }}>
        <div className="max-w-5xl mx-auto px-5 pt-24 pb-2">
          <button
            onClick={() => navigate('/opportunites')}
            className="flex items-center gap-2 text-white/30 hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-widest mb-6"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Retour aux opportunités
          </button>
        </div>

        <div className="max-w-5xl mx-auto px-5 pb-10">
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-4">
                <OpportunityTypeBadge type={opp.type} />
                <OpportunityStatusBadge statut={opp.statut} />
                {opp.demo && (
                  <span
                    className="text-[8px] px-2 py-0.5 uppercase tracking-widest"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      color: 'rgba(255,255,255,0.2)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    Démonstration
                  </span>
                )}
              </div>

              <h1
                className="text-white uppercase mb-2"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(24px, 4vw, 48px)',
                  fontWeight: 800,
                  lineHeight: 1,
                }}
              >
                {opp.titre}
              </h1>

              <div
                className="text-white/40 text-sm flex items-center gap-1.5"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <span>{opp.structure}</span>
                {opp.verified && (
                  <span className="text-[10px] font-bold" style={{ color: '#59C749' }}>
                    · ✓ Structure vérifiée
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-3 items-center">
              <button
                onClick={handleSaveToggle}
                className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all"
                style={{
                  border: `1px solid ${isSaved ? '#59C74980' : '#004020'}`,
                  color: isSaved ? '#59C749' : 'rgba(255,255,255,0.45)',
                  fontFamily: 'var(--font-body)',
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill={isSaved ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
                {isSaved ? 'Sauvegardée' : 'Sauvegarder'}
              </button>

              {opp.statut !== 'Terminée' && (
                <button
                  onClick={handleApplyClick}
                  className="px-6 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 transition-opacity"
                  style={{
                    background: '#59C749',
                    color: 'white',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {role === 'talent' ? 'Postuler avec mon profil' : 'Postuler'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-5xl mx-auto px-5 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Details column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Key info table */}
            <div>
              <div
                className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Informations clés
              </div>
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-px"
                style={{ background: '#004020' }}
              >
                {keyInfoItems.map((item) => (
                  <div
                    key={item.l}
                    className="p-4"
                    style={{ background: '#071A11' }}
                  >
                    <div
                      className="text-[9px] uppercase tracking-widest text-white/25 mb-1"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {item.l}
                    </div>
                    <div
                      className="text-white text-sm font-semibold"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {item.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <div
                className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                À propos de cette opportunité
              </div>
              <p
                className="text-white/55 text-sm leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {opp.description}
              </p>
            </div>

            {/* Profil recherché */}
            {opp.postes && opp.postes.length > 0 && (
              <div>
                <div
                  className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Profil recherché
                </div>
                <div
                  className="p-5 space-y-3"
                  style={{
                    background: '#071A11',
                    border: '1px solid #004020',
                  }}
                >
                  {[
                    { l: 'Sport', v: opp.sport },
                    { l: 'Âge', v: opp.age },
                    { l: 'Postes recherchés', v: opp.postes.join(', ') },
                    { l: 'Niveau', v: opp.niveau },
                  ].map((item) => (
                    <div
                      key={item.l}
                      className="flex items-center justify-between text-sm"
                    >
                      <span
                        className="text-white/30 text-xs uppercase tracking-widest"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {item.l}
                      </span>
                      <span
                        className="text-white font-semibold"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {item.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Conditions */}
            {opp.conditions && opp.conditions.length > 0 && (
              <div>
                <div
                  className="text-[9px] font-bold uppercase tracking-widest mb-4 text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Conditions de candidature
                </div>
                <div className="space-y-2">
                  {opp.conditions.map((cond: string, index: number) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 text-sm text-white/55"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      <span
                        className="mt-0.5 flex-shrink-0 w-4 h-4 flex items-center justify-center text-[10px] font-bold"
                        style={{ color: '#59C749' }}
                      >
                        ✓
                      </span>
                      <span>{cond}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky sidebar card */}
          <div className="space-y-4">
            {opp.statut === 'Terminée' ? (
              <div
                className="p-5 text-center"
                style={{ background: '#071A11', border: '1px solid #004020' }}
              >
                <OpportunityStatusBadge statut={opp.statut} />
                <p
                  className="text-white/30 text-xs mt-3"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Cette opportunité est clôturée.
                </p>
              </div>
            ) : (
              <div
                className="p-6"
                style={{ background: '#071A11', border: '1px solid #004020' }}
              >
                <div
                  className="text-[9px] font-bold uppercase tracking-widest mb-3 text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Candidature
                </div>
                <OpportunityStatusBadge statut={opp.statut} />
                {opp.dateLimite && (
                  <p
                    className="text-white/30 text-xs mt-3 mb-5"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Clôture : {opp.dateLimite}
                  </p>
                )}
                <button
                  onClick={handleApplyClick}
                  className="w-full py-3 text-xs font-bold uppercase tracking-widest cursor-pointer hover:opacity-90 mb-3 transition-opacity"
                  style={{
                    background: '#59C749',
                    color: 'white',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  Postuler avec mon profil
                </button>
                {!loggedIn && (
                  <p
                    className="text-white/25 text-[10px] text-center"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    Pas encore de profil ?{' '}
                    <button
                      onClick={() => navigate('/inscription')}
                      className="underline cursor-pointer hover:text-white/50 transition-colors"
                    >
                      Créer mon profil sportif
                    </button>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Similar opportunities */}
        {similarOpps.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-5 h-px" style={{ background: '#59C749' }} />
              <h2
                className="text-white uppercase"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                Autres opportunités à découvrir
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {similarOpps.map((item: Opportunity) => (
                <OpportunityCard
                  key={item.id}
                  opp={item}
                  onClick={() => handleSelectSimilar(item)}
                  onSave={() => toggleSaveOpportunity(item.id)}
                  saved={isOpportunitySaved(item.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />

      {/* Mobile fixed bottom bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden flex gap-px"
        style={{ background: '#071A11', borderTop: '1px solid #004020' }}
      >
        <button
          onClick={handleSaveToggle}
          className="flex-1 py-3.5 flex flex-col items-center gap-1 cursor-pointer text-xs"
          style={{
            color: isSaved ? '#59C749' : 'rgba(255,255,255,0.4)',
            fontFamily: 'var(--font-body)',
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={isSaved ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          Sauvegarder
        </button>
        {opp.statut !== 'Terminée' && (
          <button
            onClick={handleApplyClick}
            className="flex-1 py-3.5 text-sm font-bold uppercase tracking-widest cursor-pointer hover:opacity-90"
            style={{
              background: '#59C749',
              color: 'white',
              fontFamily: 'var(--font-body)',
            }}
          >
            Postuler
          </button>
        )}
      </div>

      {/* Incomplete profile modal with strict hasMinimumApplicationData logic */}
      <IncompleteProfileModal
        talent={currentTalent}
        isOpen={incompleteModalOpen}
        onClose={() => setIncompleteModalOpen(false)}
        onCompleteProfile={() => {
          setIncompleteModalOpen(false);
          navigate('/dashboard');
        }}
        onContinueAnyway={() => {
          setIncompleteModalOpen(false);
          setApplyModalOpen(true);
        }}
      />

      {/* Application confirmation modal */}
      {currentTalent && (
        <ApplicationModal
          opp={opp}
          talent={currentTalent}
          isOpen={applyModalOpen}
          onClose={() => setApplyModalOpen(false)}
          onSubmit={(note) => {
            submitApplication(opp.id, note);
          }}
          onExploreMore={() => {
            navigate('/opportunites');
          }}
          onViewDashboard={() => {
            navigate('/dashboard');
          }}
        />
      )}
    </div>
  );
};
