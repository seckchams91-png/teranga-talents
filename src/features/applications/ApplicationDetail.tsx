import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CandidateApplication, ApplicationStatus } from '../../types/application';
import { Talent } from '../../types/talent';
import { Opportunity } from '../../types/opportunity';
import { Shortlist } from '../../types/shortlist';
import { generateSlug } from '../../utils/helpers';
import { ShortlistSelector } from '../shortlists/ShortlistSelector';

interface ApplicationDetailProps {
  application: CandidateApplication;
  talent: Talent;
  opportunity: Opportunity;
  shortlists: Shortlist[];
  onUpdateStatus: (newStatus: ApplicationStatus) => void;
  onUpdateNotes: (notes: string) => void;
  onToggleShortlist: (shortlistId: string, talentId: number) => void;
  onCreateShortlist: (nom: string, description: string) => Shortlist;
  onClose?: () => void;
}

export const ApplicationDetail: React.FC<ApplicationDetailProps> = ({
  application,
  talent,
  opportunity,
  shortlists,
  onUpdateStatus,
  onUpdateNotes,
  onToggleShortlist,
  onCreateShortlist,
  onClose,
}) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'candidature' | 'profil' | 'videos'>('candidature');
  const [internalNotes, setInternalNotes] = useState(application.notesInternes || '');
  const [notesSaved, setNotesSaved] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  const handleSaveNotes = () => {
    onUpdateNotes(internalNotes);
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2500);
  };

  const statusOptions: ApplicationStatus[] = [
    'Nouvelle',
    'À étudier',
    'Présélectionnée',
    'Invitée',
    'Refusée',
  ];

  // Factual criteria evaluations (zero automated score, zero AI ranking, strict factual indicators)
  const ageNumbers = opportunity.age.match(/\d+/g)?.map(Number) || [];
  let ageStatus: 'conforme' | 'non_conforme' | 'a_verifier' | 'non_disponible' = 'a_verifier';
  if (!talent.age) {
    ageStatus = 'non_disponible';
  } else if (ageNumbers.length >= 2) {
    const minAge = Math.min(...ageNumbers);
    const maxAge = Math.max(...ageNumbers);
    ageStatus = talent.age >= minAge && talent.age <= maxAge ? 'conforme' : 'non_conforme';
  } else if (ageNumbers.length === 1) {
    ageStatus = talent.age <= ageNumbers[0] ? 'conforme' : 'non_conforme';
  }

  const posteMatches =
    opportunity.postes.some(
      (p) =>
        p.toLowerCase() === 'tous postes' ||
        talent.poste.toLowerCase().includes(p.toLowerCase()) ||
        (talent.postes_secondaires &&
          talent.postes_secondaires.some((ps) => ps.toLowerCase().includes(p.toLowerCase())))
    );
  const posteStatus: 'conforme' | 'a_verifier' | 'non_disponible' = !talent.poste
    ? 'non_disponible'
    : posteMatches
    ? 'conforme'
    : 'a_verifier';

  const videoStatus: 'conforme' | 'non_disponible' =
    talent.videos && talent.videos.length > 0 ? 'conforme' : 'non_disponible';

  const criteriaList = [
    {
      id: 'crit-age',
      label: 'Âge requis',
      requis: opportunity.age,
      constate: talent.age ? `${talent.age} ans` : 'Non renseigné',
      status: ageStatus,
      note:
        ageStatus === 'conforme'
          ? 'Âge conforme aux critères de l’opportunité'
          : ageStatus === 'non_conforme'
          ? 'Âge en dehors de la tranche ciblée'
          : '— Information non disponible',
    },
    {
      id: 'crit-poste',
      label: 'Poste ciblé',
      requis: opportunity.postes.join(', '),
      constate: talent.poste || 'Non renseigné',
      status: posteStatus,
      note:
        posteStatus === 'conforme'
          ? 'Correspondance directe avec le poste recherché'
          : posteStatus === 'a_verifier'
          ? 'Poste différent ou profil polyvalent à évaluer par le staff'
          : '— Information non disponible',
    },
    {
      id: 'crit-video',
      label: 'Preuve vidéo',
      requis: 'Extraits vidéo recommandés',
      constate:
        talent.videos && talent.videos.length > 0
          ? `${talent.videos.length} vidéo${talent.videos.length > 1 ? 's' : ''}`
          : 'Aucune vidéo',
      status: videoStatus,
      note:
        videoStatus === 'conforme'
          ? `${talent.videos.length} vidéo(s) consultable(s) dans l'onglet Vidéos`
          : '— Information non disponible (aucune vidéo publiée)',
    },
    ...(opportunity.conditions || []).map((cond, idx) => ({
      id: `crit-cond-${idx}`,
      label: `Condition déclarative #${idx + 1}`,
      requis: cond,
      constate: 'Déclaration candidat',
      status: 'a_verifier' as const,
      note: 'Critère administratif / physique à vérifier par la structure lors de la convocation',
    })),
  ];

  return (
    <div
      className="flex flex-col h-full overflow-y-auto"
      style={{
        background: '#071A11',
        border: '1px solid #004020',
      }}
    >
      {/* Dossier Header */}
      <div className="p-6 border-b border-[#004020]">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-4">
            <img
              src={talent.photo}
              alt={talent.prenom}
              className="w-16 h-16 object-cover flex-shrink-0"
              style={{ border: '1px solid #004020' }}
            />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2
                  className="text-white font-bold text-xl uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {talent.prenom} {talent.nom}
                </h2>
                {talent.mineur && (
                  <span
                    className="text-[9px] px-1.5 py-0.5 font-bold uppercase"
                    style={{ background: '#E31B23', color: 'white' }}
                  >
                    -18 ans
                  </span>
                )}
                {talent.verified && (
                  <span className="text-[10px] font-bold" style={{ color: '#59C749' }}>
                    ✓ Vérifié
                  </span>
                )}
              </div>

              <div
                className="text-white/40 text-xs mt-1"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {talent.poste} · {talent.club} ({talent.division}) · {talent.ville}
              </div>

              <div
                className="text-xs mt-1.5 flex items-center gap-3"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <span className="text-white/30">
                  Candidature pour :{' '}
                  <strong className="text-white/70 font-semibold">
                    {opportunity.titre}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                navigate(`/talents/${generateSlug(talent.id, `${talent.prenom}-${talent.nom}`)}`)
              }
              className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/50 hover:text-white border border-[#004020] hover:border-white/20 transition-all cursor-pointer"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Fiche publique ↗
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="p-1.5 text-white/30 hover:text-white transition-colors cursor-pointer"
                aria-label="Fermer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Protection des mineurs banner */}
        {talent.mineur && (
          <div
            className="p-3 mb-4 flex items-start gap-2.5"
            style={{
              background: 'rgba(227, 27, 35, 0.08)',
              border: '1px solid rgba(227, 27, 35, 0.25)',
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E31B23"
              strokeWidth="2"
              className="flex-shrink-0 mt-0.5"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <p
              className="text-white/60 text-[11px] leading-relaxed"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <strong className="text-white">Protection des sportifs mineurs :</strong> Ce talent
              a moins de 18 ans. Ses coordonnées personnelles (téléphone direct, adresse) ne sont
              pas communiquées. Les démarches de convocation doivent s'effectuer via son club
              formateur ({talent.club}) ou son représentant légal.
            </p>
          </div>
        )}

        {/* Status management toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5">
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] font-bold uppercase tracking-widest text-white/30"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Statut :
            </span>
            <div className="flex flex-wrap gap-1.5">
              {statusOptions.map((st) => (
                <button
                  key={st}
                  onClick={() => onUpdateStatus(st)}
                  className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all ${
                    application.statut === st
                      ? 'bg-white text-black font-extrabold'
                      : 'bg-white/5 text-white/40 hover:text-white hover:bg-white/10'
                  }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <ShortlistSelector
            talentId={talent.id}
            shortlists={shortlists}
            selectedShortlistIds={application.shortlistIds}
            onToggleShortlist={onToggleShortlist}
            onCreateShortlist={onCreateShortlist}
          />
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-[#004020] px-6 bg-[#002D1B]">
        {(
          [
            ['candidature', 'Dossier & Motivation'],
            ['profil', 'Profil Sportif & Stats'],
            ['videos', `Vidéos (${talent.videos.length})`],
          ] as const
        ).map(([tabKey, label]) => (
          <button
            key={tabKey}
            onClick={() => setActiveTab(tabKey)}
            className={`py-3 px-4 text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all ${
              activeTab === tabKey
                ? 'text-[#59C749] border-b-2 border-[#59C749]'
                : 'text-white/30 hover:text-white/70'
            }`}
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6 flex-1">
        {/* TAB 1: Dossier & Motivation */}
        {activeTab === 'candidature' && (
          <div className="space-y-6">
            {/* Candidate Message */}
            <div>
              <div
                className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Message transmis par le sportif
              </div>
              <div
                className="p-4 bg-[#002D1B] border border-[#004020] text-white/80 text-sm leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {application.messageCandidat ? (
                  `« ${application.messageCandidat} »`
                ) : (
                  <span className="italic text-white/30">
                    Aucun message particulier joint par le sportif.
                  </span>
                )}
              </div>
            </div>

            {/* Factual criteria checklist */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div
                  className="text-[10px] font-bold uppercase tracking-widest text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Conformité aux critères de l'opportunité (Vérification factuelle)
                </div>
                <span className="text-[9px] text-white/40">
                  Aucun score automatisé · Décision humaine du staff
                </span>
              </div>

              <div className="space-y-2">
                {criteriaList.map((crit) => (
                  <div
                    key={crit.id}
                    className="p-3.5 bg-[#002D1B] border border-[#004020] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className="text-white font-bold text-xs"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {crit.label}
                        </span>
                        <span className="text-[10px] text-white/40">
                          (Requis : <strong className="text-white/70 font-medium">{crit.requis}</strong>)
                        </span>
                      </div>
                      <div className="text-[11px] text-white/60 flex items-center gap-2 flex-wrap" style={{ fontFamily: 'var(--font-body)' }}>
                        <span>Donnée profil : <strong className="text-white font-semibold">{crit.constate}</strong></span>
                        <span>·</span>
                        <span className="text-white/40 italic">{crit.note}</span>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      {crit.status === 'conforme' && (
                        <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#59C749]/20 text-[#59C749] border border-[#59C749]/40">
                          ✓ Conforme
                        </span>
                      )}
                      {crit.status === 'a_verifier' && (
                        <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/30">
                          À vérifier
                        </span>
                      )}
                      {crit.status === 'non_conforme' && (
                        <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-red-500/10 text-red-400 border border-red-500/30">
                          ⚠️ Non conforme
                        </span>
                      )}
                      {crit.status === 'non_disponible' && (
                        <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-white/5 text-white/40 border border-white/10">
                          — Information non disponible
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Internal recruitment notes */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div
                  className="text-[10px] font-bold uppercase tracking-widest text-white/30"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Notes internes de la structure (confidentiel)
                </div>
                {notesSaved && (
                  <span className="text-[10px] font-semibold text-[#59C749]">
                    ✓ Notes sauvegardées
                  </span>
                )}
              </div>
              <textarea
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                placeholder="Ajoutez vos impressions de scouting, points forts, points de vigilance, convocations prévues…"
                rows={4}
                className="w-full p-4 bg-[#002D1B] border border-[#004020] text-white text-xs outline-none focus:border-[#59C749] transition-all placeholder-white/20 resize-none"
                style={{ fontFamily: 'var(--font-body)' }}
              />
              <div className="flex justify-end mt-2">
                <button
                  onClick={handleSaveNotes}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-widest bg-[#59C749] hover:bg-[#4eb53f] text-white cursor-pointer transition-colors"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Enregistrer la note
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Profil Sportif & Stats */}
        {activeTab === 'profil' && (
          <div className="space-y-6">
            {/* Morphologie */}
            <div>
              <div
                className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                Données athlétiques & Morphologie
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: 'Taille', val: `${talent.taille} cm` },
                  { label: 'Poids', val: `${talent.poids} kg` },
                  { label: 'Pied fort', val: talent.pied },
                  { label: 'Statut contractuel', val: talent.statut },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-[#002D1B] border border-[#004020]">
                    <div className="text-[9px] uppercase tracking-wider text-white/30 mb-1">
                      {item.label}
                    </div>
                    <div className="text-sm font-bold text-white">{item.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats de saison */}
            {talent.stats && talent.stats.length > 0 && (
              <div>
                <div
                  className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Statistiques en compétition
                </div>
                <div className="overflow-x-auto border border-[#004020]">
                  <table className="w-full text-left text-xs text-white/70" style={{ fontFamily: 'var(--font-body)' }}>
                    <thead className="bg-[#002D1B] text-[9px] uppercase tracking-wider text-white/35 border-b border-[#004020]">
                      <tr>
                        <th className="p-3">Saison</th>
                        <th className="p-3">Club</th>
                        <th className="p-3 text-center">Matchs</th>
                        <th className="p-3 text-center">Buts</th>
                        <th className="p-3 text-center">Passes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#004020] bg-[#071A11]">
                      {talent.stats.map((st, i) => (
                        <tr key={i}>
                          <td className="p-3 font-semibold text-white">{st.saison}</td>
                          <td className="p-3">{st.club}</td>
                          <td className="p-3 text-center">{st.matchs}</td>
                          <td className="p-3 text-center font-bold text-[#59C749]">{st.buts}</td>
                          <td className="p-3 text-center">{st.passes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Présentation / Bio */}
            {talent.bio && (
              <div>
                <div
                  className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Présentation personnelle
                </div>
                <div className="p-4 bg-[#002D1B] border border-[#004020] text-xs text-white/70 leading-relaxed">
                  {talent.bio}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Vidéos */}
        {activeTab === 'videos' && (
          <div className="space-y-4">
            {talent.videos.length > 0 ? (
              <>
                {/* Active video player simulation */}
                <div className="relative aspect-video bg-black border border-[#004020] overflow-hidden group">
                  <img
                    src={talent.videos[activeVideoIndex]?.thumb}
                    alt={talent.videos[activeVideoIndex]?.titre}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="text-white font-semibold text-sm mt-3">
                      {talent.videos[activeVideoIndex]?.titre}
                    </span>
                  </div>
                </div>

                {/* Playlist thumbnails */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {talent.videos.map((vid, idx) => (
                    <div
                      key={vid.id}
                      onClick={() => setActiveVideoIndex(idx)}
                      className={`p-2 bg-[#002D1B] border cursor-pointer transition-all ${
                        activeVideoIndex === idx ? 'border-[#59C749]' : 'border-[#004020] hover:border-white/20'
                      }`}
                    >
                      <div className="text-xs font-semibold text-white truncate mb-1">
                        {vid.titre}
                      </div>
                      <div className="text-[10px] text-white/30">
                        {vid.vues.toLocaleString('fr-FR')} vues
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="p-10 text-center text-white/30 text-xs">
                Aucune vidéo enregistrée pour ce sportif.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
